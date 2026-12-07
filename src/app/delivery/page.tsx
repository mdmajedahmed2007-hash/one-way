import Link from "next/link";
import { SITE } from "@/lib/site";

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="fade-in text-xs font-bold tracking-[0.3em] text-flame-600">ডেলিভারি তথ্য</p>
      <h1 className="fade-in mt-3 font-display text-4xl font-black sm:text-5xl">ডেলিভারি তথ্য</h1>

      <div className="mt-8 overflow-visible rounded-[20px] border-2 border-amber-400 bg-amber-50 p-6 sm:p-7">
        <h2 className="font-bold text-amber-800">খসড়া নীতিমালা — দয়া করে পড়ুন</h2>
        <p className="mt-3 leading-relaxed text-amber-900">
          এই পাতার তথ্যগুলো খসড়া। ডেলিভারি চার্জ, ক্যাশ অন ডেলিভারি ও রিটার্নের নিয়ম এখনো দোকানের সাথে কনফার্ম করা হয়নি।
          অর্ডার করার আগে দোকানে কল করে এগুলো জেনে নিন।
        </p>
      </div>

      <div className="mt-10 space-y-6">
        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">অর্ডার প্রক্রিয়া</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-ink-muted">
            <li>কালেকশন থেকে পাঞ্জাবি বেছে কার্টে যোগ করুন।</li>
            <li>চেকআউটে নাম, ফোন ও ঠিকানা দিন।</li>
            <li>অর্ডার শেষে অর্ডার আইডি পাবেন — ট্র্যাক পাতায় অর্ডারের বিবরণ দেখতে পাবেন।</li>
            <li>আসল মূল্য, ডেলিভারি চার্জ ও সময় জানতে দোকানে কল করুন।</li>
          </ol>
        </section>

        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">ডেলিভারি চার্জ</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            ডেলিভারি চার্জ এখনো নির্ধারণ করা হয়নি। ঢাকার ভেতরে ও ঢাকার বাইরে চার্জ আলাদা হতে পারে — অর্ডারের সময়
            দোকানে কল করে জেনে নিন।
          </p>
        </section>

        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">ক্যাশ অন ডেলিভারি</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            ক্যাশ অন ডেলিভারি আছে কি না, তা এখনো কনফার্ম করা হয়নি। অর্ডারের আগে দোকানে কল করে জিজ্ঞেস করুন।
          </p>
        </section>

        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">রিটার্ন ও এক্সচেঞ্জ</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            রিটার্ন বা এক্সচেঞ্জের নিয়ম এখনো নির্ধারণ করা হয়নি। সাইজ বা কালার নিয়ে দ্বিধা থাকলে অর্ডারের আগেই
            দোকানে কল করে কথা বলুন।
          </p>
        </section>

        <section className="reveal rounded-[20px] border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">শোরুম থেকে সংগ্রহ</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">
            সরাসরি শোরুমে এসে দেখে কিনতে পারেন — ঠিকানা: {SITE.address}। ফোন: <a href={SITE.phoneHref} className="font-bold text-flame-600">{SITE.phoneDisplay}</a>।
          </p>
        </section>
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <a href={SITE.phoneHref} className="btn-lift rounded-full bg-flame-600 px-8 py-4 font-bold text-white transition-colors hover:bg-flame-500">
          দোকানে কল করুন
        </a>
        <Link href="/collection" className="btn-lift rounded-full border-2 border-ink px-8 py-4 font-bold transition-colors hover:bg-ink hover:text-white">কালেকশন দেখুন</Link>
      </div>
    </div>
  );
}
