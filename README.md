# KROY (ক্রয় বিডি) — Full-Stack Web Studio & Template Marketplace

Next.js 14 (App Router) + PostgreSQL + Prisma ORM + Admin Auth + Automated Playwright Screenshot Worker + Telegram/WhatsApp Order Pipeline।

---

## ১. ব্যাকএন্ড ও ডাটাবেজ আর্কিটেকচার

- **Database:** PostgreSQL 16 (লোকাল Docker, অথবা ফ্রি ক্লাউড **Neon** / **Supabase**)।
- **ORM:** Prisma (`prisma/schema.prisma`) — ৫টি মূল টেবিল:
  - `AdminUser` (scrypt হ্যাশড পাসওয়ার্ড + HMAC-SHA256 `HttpOnly` সেশন কুকি)
  - `Template` (বাইলিঙ্গুয়াল `descriptionBn`/`descriptionEn`, প্রাইস, ক্যাটাগরি, HTML সোর্স কোড, থাম্বনেইল URL, ভিউ কাউন্টার)
  - `Order` (অটো `KROY-2026-XXXX` কোড, কাস্টমার নাম, WhatsApp, ডোমেইন, bKash/Nagad `TrxID`, পেমেন্ট ও ডেলিভারি স্ট্যাটাস)
  - `ScreenshotJob` (অ্যাডমিন HTML কোড দিলে অটোমেটিক স্ক্রিনশট কিউ)
  - `SiteSetting` (WhatsApp নম্বর, bKash/Nagad নম্বর, ডিফল্ট থিম/ভাষা)
- **Automated Screenshot Worker:** `scripts/screenshot-worker.mjs` (Playwright দিয়ে HTML রেন্ডার করে `public/thumbnails/` অথবা Supabase Storage-এ সেভ করে ডাটাবেজ আপডেট করে)।

---

## ২. ৫ মিনিটে সেটআপ (Local বা Cloud)

```bash
# ১. ডিপেন্ডেন্সি ইনস্টল
npm install

# ২. .env ফাইল তৈরি করুন (.env.example থেকে কপি করে মান বসান)
cp .env.example .env

# ৩. লোকাল PostgreSQL চালু করুন (অথবা Neon/Supabase এর DATABASE_URL দিন)
docker compose up -d

# ৪. ডাটাবেজ টেবিল তৈরি ও ডিফল্ট ডেটা (Admin + ৬টি টেমপ্লেট) সিড করুন
npm run db:push
npm run db:seed

# ৫. ডেভ সার্ভার চালু করুন
npm run dev
```

অ্যাডমিন লগইন ডিফল্ট (`.env` থেকে পরিবর্তনযোগ্য):
- **Email:** `admin@kroybd.com`
- **Password:** `ChangeMeStrongPass!2026`

---

## ৩. সব REST API এন্ডপয়েন্ট

| Method | Endpoint | Access | কাজ |
|---|---|---|---|
| `GET` | `/api/health` | Public | ডাটাবেজ কানেকশন চেক |
| `POST` | `/api/auth/login` | Public | অ্যাডমিন লগইন ও `HttpOnly` কুকি সেট |
| `POST` | `/api/auth/logout` | Public | লগআউট |
| `GET` | `/api/auth/me` | Admin | বর্তমান সেশন যাচাই |
| `GET` | `/api/templates` | Public | ফিল্টারসহ (`tier`, `category`, `q`, `featured`) টেমপ্লেট লিস্ট |
| `POST` | `/api/templates` | Admin | নতুন টেমপ্লেট + অটো স্ক্রিনশট জব তৈরি |
| `GET` | `/api/templates/[slug]` | Public | সিঙ্গেল টেমপ্লেট + ভিউ কাউন্ট +১ |
| `PATCH` / `DELETE` | `/api/templates/[slug]` | Admin | টেমপ্লেট এডিট / ডিলিট |
| `GET` | `/api/templates/[slug]/preview` | Public | ডাটাবেজের HTML স্যান্ডবক্স লাইভ প্রিভিউ |
| `POST` | `/api/orders` | Public | নতুন অর্ডার সেভ + Telegram অ্যালার্ট + WhatsApp লিংক |
| `GET` | `/api/orders` | Admin | সব অর্ডার লিস্ট ও সার্চ |
| `PATCH` / `DELETE` | `/api/orders/[id]` | Admin | অর্ডার স্ট্যাটাস ও bKash/Nagad পেমেন্ট আপডেট |
| `GET` | `/api/admin/stats` | Admin | ড্যাশবোর্ড KPI (মোট আয়, পেন্ডিং অর্ডার, লাইভ সাইট) |
| `GET` / `PATCH` | `/api/settings` | Public / Admin | সাইট কনফিগারেশন (WhatsApp, bKash, থিম) |
| `POST` | `/api/publish-template` | Admin | কোড পেস্ট করে ১-ক্লিক পাবলিশ + অটো থাম্বনেইল |

---

## ৪. অটোমেটেড স্ক্রিনশট ওয়ার্কার চালানো

অ্যাডমিন থেকে নতুন টেমপ্লেট HTML পেস্ট করলে ডাটাবেজে `ScreenshotJob` (`queued`) তৈরি হয়। নিচের কমান্ড চালালে Playwright সব কিউড টেমপ্লেটের স্ক্রিনশট তুলে সেভ করে নেয়:

```bash
npx playwright install chromium
npm run worker:screenshots
```
