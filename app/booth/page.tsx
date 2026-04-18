import Link from 'next/link';
import CameraBooth from '../components/booth/CameraBooth';

export default function BoothPage() {
  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/" className="text-sm font-medium text-gray-500 hover:text-gray-900">
              ← Back to Home
            </Link>
            <h1 className="mt-2 text-3xl font-black text-gray-900">Photobooth Booth</h1>
            <p className="mt-2 text-sm text-gray-600">
              Template-based 4-shot photobooth with vertical and horizontal strip support.
            </p>
          </div>
        </div>

        <CameraBooth />
      </div>
    </main>
  );
}