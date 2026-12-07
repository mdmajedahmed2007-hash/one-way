import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-24 text-center">
      <p className="font-display text-7xl font-black text-outline">404</p>
      <h1 className="mt-4 font-display text-4xl font-black">This page was not found</h1>
      <p className="mt-3 text-ink-muted">The link may be wrong, or the page may have been removed.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-flame-600 px-8 py-3.5 font-bold text-white hover:bg-flame-500 transition-colors">Back to Home</Link>
    </div>
  );
}
