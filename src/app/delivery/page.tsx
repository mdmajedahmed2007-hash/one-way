import Link from "next/link";
import { SITE } from "@/lib/site";

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14">
      <p className="text-xs font-bold tracking-[0.3em] text-flame-600">DELIVERY INFORMATION</p>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-black">ডেলিভারি তথ্য</h1>

      <div className="mt-6 rounded-2xl border-2 border-amber-400 bg-amber-50 p-6">
        <h2 className="font-bold text-amber-800">খসড়া নীতিমালা — দয়া করে পড়ুন</h2>
        <p className="mt-2 font-bangla leading-relaxed text-amber-900">
          এই পাতার তথ্যগুলো খসড়া। ডেলিভারি চার্জ, ক্যাশ অন ডেলিভারি (COD) ও রিটার্নের নিয়ম এখনো দোকানের সাথে কনফার্ম করা হয়নি।
          অর্ডার করার আগে WhatsApp-এ দোকান থেকে এগুলো জেনে নিন।
        </p>
      </div>

      <div className="mt-8 space-y-6">
        <section className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">অর্ডার প্রক্রিয়া</h2>
          <ol className="mt-3 list-decimal list-inside space-y-2 font-bangla leading-relaxed text-ink-muted">
            <li>কালেকশন থেকে পাঞ্জাবি বেছে কার্টে যোগ করুন।</li>
            <li>চেকআউটে নাম, ফোন ও ঠিকানা দিন।</li>
            <li>অর্ডারটি WhatsApp-এ যাবে — মেসেজটি পাঠালেই অর্ডার দোকানে পৌঁছাবে।</li>
            <li>দোকান থেকে কনফার্মেশন পাবেন — তখনই মূল্য, ডেলিভারি চার্জ ও সময় ঠিক হবে।</li>
          </ol>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">ডেলিভারি চার্জ</h2>
          <p className="mt-3 font-bangla leading-relaxed text-ink-muted">
            ডেলিভারি চার্জ এখনো নির্ধারণ করা হয়নি। ঢাকার ভেতরে ও ঢাকার বাইরে চার্জ আলাদা হতে পারে — অর্ডারের সময়
            WhatsApp-এ দোকান থেকে জেনে নিন।
          </p>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">ক্যাশ অন ডেলিভারি (COD)</h2>
          <p className="mt-3 font-bangla leading-relaxed text-ink-muted">
            ক্যাশ অন ডেলিভারি আছে কি না, তা এখনো কনফার্ম করা হয়নি। অর্ডারের আগে দোকানকে জিজ্ঞেস করুন।
          </p>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">রিটার্ন ও এক্সচেঞ্জ</h2>
          <p className="mt-3 font-bangla leading-relaxed text-ink-muted">
            রিটার্ন বা এক্সচেঞ্জের নিয়ম এখনো নির্ধারণ করা হয়নি। সাইজ বা কালার নিয়ে দ্বিধা থাকলে অর্ডারের আগেই
            WhatsApp-এ দোকানের সাথে কথা বলুন।
          </p>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">শোরুম থেকে সংগ্রহ</h2>
          <p className="mt-3 font-bangla leading-relaxed text-ink-muted">
            সরাসরি শোরুমে এসে দেখে কিনতে পারেন — ঠিকানা: {SITE.address}। ফোন: {SITE.phoneDisplay}।
          </p>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-flame-600 px-7 py-3.5 font-bold text-white hover:bg-flame-500 transition-colors">
          WhatsApp-এ ডেলিভারি জিজ্ঞেস করুন
        </a>
        <Link href="/collection" className="rounded-full border-2 border-ink px-7 py-3.5 font-bold hover:bg-ink hover:text-white transition-colors">কালেকশন দেখুন</Link>
      </div>
    </div>
  );
}
