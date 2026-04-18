import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-100">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 text-center">
        <div className="inline-flex rounded-full border border-pink-200 bg-pink-50 px-4 py-2 text-sm font-medium text-pink-700">
          Next.js 4-Shot Photobooth
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl font-black tracking-tight text-gray-900 md:text-6xl">
          Template-based photobooth with vertical and horizontal strips
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
          This version supports 4 automatic shots, PNG overlay templates, and a final
          downloadable photo strip preview.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/booth"
            className="rounded-2xl bg-gray-900 px-6 py-4 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Open Booth
          </Link>
          <Link
            href="/preview"
            className="rounded-2xl border border-gray-300 px-6 py-4 text-sm font-semibold text-gray-700 hover:bg-white"
          >
            Go to Preview
          </Link>
        </div>
      </section>
    </main>
  );
}