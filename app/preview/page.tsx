'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import { downloadDataUrl } from '../lib/photo';
import { clearLastPhoto, getLastPhoto } from '../lib/storage';
import type { SavedPhotoStrip } from '../types/photobooth';

function getShotCountFromLayout(layoutType: string) {
  const match = layoutType.match(/_(\d+)$/);
  return match ? Number(match[1]) : null;
}

export default function PreviewPage() {
  const [photo, setPhoto] = useState<SavedPhotoStrip | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadPhoto() {
      try {
        const saved = await getLastPhoto();
        if (mounted) {
          setPhoto(saved);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadPhoto();

    return () => {
      mounted = false;
    };
  }, []);

  const handleDownload = () => {
    if (!photo) return;

    const fileName = `photobooth-${photo.templateId}-${new Date(photo.capturedAt)
      .toISOString()
      .replace(/[:.]/g, '-')}.png`;

    downloadDataUrl(photo.dataUrl, fileName);
  };

  const handleClear = async () => {
    await clearLastPhoto();
    setPhoto(null);
  };

  const shotCount = photo ? getShotCountFromLayout(photo.layoutType) : null;

  if (loading) {
    return (
      <main className="min-h-screen px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">
            <div className="text-lg font-semibold text-gray-900">Loading preview...</div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <Link href="/" className="text-sm font-medium text-gray-500 hover:text-gray-900">
            ← Back to Home
          </Link>
          <h1 className="mt-2 text-3xl font-black text-gray-900">Preview Result</h1>
          <p className="mt-2 text-sm text-gray-600">
            Final photo strip generated from your selected PNG template.
          </p>
        </div>

        {!photo ? (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
            <div className="text-lg font-semibold text-gray-900">No photo strip yet</div>
            <p className="mt-2 text-sm text-gray-600">
              Go to the booth page and run a photo session first.
            </p>
            <Link
              href="/booth"
              className="mt-6 inline-flex rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              Go to Booth
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <img
                src={photo.dataUrl}
                alt="Photobooth Result"
                className="mx-auto block h-auto max-h-[80vh] w-auto max-w-full rounded-2xl"
              />
            </div>

            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">Photo Info</h2>

              <div className="mt-5 space-y-3 text-sm text-gray-600">
                <div>
                  <span className="font-semibold text-gray-900">Template:</span>{' '}
                  {photo.templateName}
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Layout:</span>{' '}
                  {photo.layoutType}
                </div>
                {shotCount ? (
                  <div>
                    <span className="font-semibold text-gray-900">Shots:</span> {shotCount}
                  </div>
                ) : null}
                <div>
                  <span className="font-semibold text-gray-900">Captured at:</span>{' '}
                  {new Date(photo.capturedAt).toLocaleString()}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button
                  onClick={handleDownload}
                  className="rounded-2xl bg-pink-600 px-5 py-3 text-sm font-semibold text-white hover:bg-pink-500"
                >
                  Download Photo Strip
                </button>

                <Link
                  href="/booth"
                  className="rounded-2xl border border-gray-300 px-5 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Retake Photos
                </Link>

                <button
                  onClick={handleClear}
                  className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-100"
                >
                  Clear Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}