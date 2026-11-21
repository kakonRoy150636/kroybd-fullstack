import { getSetting } from "@/lib/settings";

export function buildWhatsAppOrderUrl(params: {
  orderCode: string;
  templateTitle: string;
  customerName: string;
  whatsappNumber: string;
  domainOption: string;
  notes?: string | null;
}): string {
  const adminPhone = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801700000000").replace(/\D/g, "");
  const lines = [
    `KROY Order #${params.orderCode}`,
    `Template: ${params.templateTitle}`,
    `Name: ${params.customerName}`,
    `WhatsApp: ${params.whatsappNumber}`,
    `Domain: ${params.domainOption}`,
  ];
  if (params.notes) lines.push(`Notes: ${params.notes}`);
  return `https://wa.me/${adminPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export async function buildWhatsAppOrderUrlWithSettings(params: {
  orderCode: string;
  templateTitle: string;
  customerName: string;
  whatsappNumber: string;
  domainOption: string;
  notes?: string | null;
}): Promise<string> {
  const adminPhone = (await getSetting("whatsapp_number", process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801700000000")).replace(/\D/g, "");
  const lines = [
    `KROY Order #${params.orderCode}`,
    `Template: ${params.templateTitle}`,
    `Name: ${params.customerName}`,
    `WhatsApp: ${params.whatsappNumber}`,
    `Domain: ${params.domainOption}`,
  ];
  if (params.notes) lines.push(`Notes: ${params.notes}`);
  return `https://wa.me/${adminPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export async function sendTelegramOrderAlert(params: {
  orderCode: string;
  templateTitle: string;
  customerName: string;
  whatsappNumber: string;
  amountBdt?: number | null;
  domainOption: string;
  notes?: string | null;
}): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const text = [
    `New KROY Order: #${params.orderCode}`,
    `Template: ${params.templateTitle}`,
    `Amount: ${params.amountBdt ? `BDT ${params.amountBdt}` : "Custom Quote"}`,
    `Customer: ${params.customerName}`,
    `WhatsApp: ${params.whatsappNumber}`,
    `Domain: ${params.domainOption}`,
    params.notes ? `Notes: ${params.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
  } catch (err) {
    console.error("[Telegram Alert Error]", err);
  }
}

export async function triggerGithubScreenshotWorkflow(payload: {
  templateId: string;
  slug: string;
  jobId: string;
}): Promise<boolean> {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  if (!token || !repo) return false;

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        event_type: "kroy_capture_template",
        client_payload: payload,
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[GitHub Dispatch Error]", err);
    return false;
  }
}
