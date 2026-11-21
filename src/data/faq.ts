import type { Locale } from "@/data/i18n";

export interface FaqItem {
  q: string;
  a: string;
  qEn: string;
  aEn: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "ওয়েবসাইট তৈরি হতে কত সময় লাগে?",
    a: "রেডিমেড টেমপ্লেট থেকে অর্ডার করলে আপনার টেক্সট ও ছবি পাওয়ার মাত্র ২৪ ঘণ্টার মধ্যেই সাইট লাইভ করে দেওয়া হয়। সম্পূর্ণ কাস্টম ডিজাইনের ক্ষেত্রে ২–৪ দিন সময় লাগে।",
    qEn: "How long does it take to build a website?",
    aEn: "Websites ordered from ready-made templates go live within 24 hours after we receive your text and images. Fully custom designs take 2–4 days.",
  },
  {
    q: "আলাদা হোস্টিং কিনতে হবে কি?",
    a: "না! আমরা ফ্রি হাই-স্পিড ক্লাউড হোস্টিং (Netlify / GitHub Pages) সেটআপ করে দিই, তাই মাসিক কোনো হোস্টিং বিল দিতে হয় না।",
    qEn: "Do I need to buy hosting separately?",
    aEn: "No. We set up free, high-speed cloud hosting (Netlify / GitHub Pages), so there are no monthly hosting bills.",
  },
  {
    q: "নিজস্ব ডোমেইন (.com / .bd) কানেক্ট করা যাবে?",
    a: "হ্যাঁ, আপনার নিজস্ব ডোমেইন থাকলে আমরা ফ্রিতে কানেক্ট করে দেব। আর না থাকলে আমরা ১ বছরের জন্য ডোমেইন কিনে সেটআপ করে দিতে পারি।",
    qEn: "Can I connect my own domain (.com / .bd)?",
    aEn: "Yes. We’ll connect your domain for free. If you don’t have one, we can purchase and set one up for a year.",
  },
  {
    q: "পেমেন্ট কীভাবে করব?",
    a: "বিকাশ, নগদ অথবা ব্যাংক ট্রান্সফারের মাধ্যমে সহজেই পেমেন্ট করতে পারবেন। অর্ডার কনফার্ম করতে ৫০% অগ্রিম এবং সাইট লাইভ দেখে বাকি ৫০% পেমেন্ট করবেন।",
    qEn: "How can I pay?",
    aEn: "You can pay using bKash, Nagad, or bank transfer. Pay 50% upfront to confirm your order and the remaining 50% after your website goes live.",
  },
  {
    q: "ডেলিভারির পর কোনো পরিবর্তন (Revision) করা যাবে?",
    a: "অবশ্যই। স্ট্যান্ডার্ড প্যাকেজে ২ বার এবং প্রিমিয়াম প্যাকেজে ৭ দিনের মধ্যে যেকোনো টেক্সট/ছবি পরিবর্তন সম্পূর্ণ ফ্রিতে করে দেওয়া হয়।",
    qEn: "Can I make changes after delivery?",
    aEn: "Of course. Standard plans include 2 revisions, and Premium plans include free text or image changes for 7 days.",
  },
];

export function getFaqItems(locale: Locale) {
  return FAQ_ITEMS.map(({ q, a, qEn, aEn }) => ({
    q: locale === "en" ? qEn : q,
    a: locale === "en" ? aEn : a,
  }));
}
