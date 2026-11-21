import fs from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { chromium } from "playwright";

const prisma = new PrismaClient();
const OUT_DIR = path.join(process.cwd(), "public", "thumbnails");

async function uploadToSupabaseIfConfigured(filename, buffer) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = process.env.SUPABASE_BUCKET || "template-thumbnails";
  if (!supabaseUrl || !serviceKey) return null;

  const uploadUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/${bucket}/${filename}`;
  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "image/webp",
      "x-upsert": "true",
    },
    body: buffer,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase upload failed (${res.status}): ${errText}`);
  }
  return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${bucket}/${filename}`;
}

async function processQueuedJobs() {
  const jobs = await prisma.screenshotJob.findMany({
    where: { status: "queued" },
    include: { template: true },
    orderBy: { createdAt: "asc" },
    take: 10,
  });

  if (jobs.length === 0) {
    console.log("No queued screenshot jobs found.");
    return;
  }

  await fs.mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

    for (const job of jobs) {
      await prisma.screenshotJob.update({
        where: { id: job.id },
        data: { status: "processing" },
      });

      try {
        const html = job.template.sourceHtml;
        if (!html) throw new Error("Template has no sourceHtml to render.");

        await page.setContent(html, { waitUntil: "networkidle", timeout: 20000 });
        await page.waitForTimeout(400);

        const pngOrWebp = await page.screenshot({
          fullPage: true,
          type: "png",
        });

        const filename = `${job.template.slug}.png`;
        let publicUrl = await uploadToSupabaseIfConfigured(filename, pngOrWebp);

        if (!publicUrl) {
          await fs.writeFile(path.join(OUT_DIR, filename), pngOrWebp);
          publicUrl = `/thumbnails/${filename}`;
        }

        await prisma.$transaction([
          prisma.template.update({
            where: { id: job.templateId },
            data: { thumbnailUrl: publicUrl },
          }),
          prisma.screenshotJob.update({
            where: { id: job.id },
            data: {
              status: "completed",
              screenshotUrl: publicUrl,
              completedAt: new Date(),
            },
          }),
        ]);

        console.log(`[OK] Captured thumbnail for ${job.template.slug} -> ${publicUrl}`);
      } catch (err) {
        await prisma.screenshotJob.update({
          where: { id: job.id },
          data: {
            status: "failed",
            errorMessage: String(err),
            completedAt: new Date(),
          },
        });
        console.error(`[FAIL] Job ${job.id}:`, err);
      }
    }
  } finally {
    await browser.close();
  }
}

processQueuedJobs()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
