'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

import CountdownOverlay from '../../components/booth/CountdownOverlay';
import TemplateSelector from '../../components/booth/TemplateSelector';
import { startVideoStream, stopVideoStream } from '../../lib/camera';
import { captureSingleFrame, generatePhotoStrip } from '../../lib/photo';
import { saveLastPhoto } from '../../lib/storage';
import { getTemplateById, PHOTO_TEMPLATES } from '../../lib/templates';

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function CameraBooth() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isSessionRunning, setIsSessionRunning] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState<number | null>(null);
  const [currentShot, setCurrentShot] = useState<number | null>(null);
  const [capturedShots, setCapturedShots] = useState<string[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState(PHOTO_TEMPLATES[0].id);

  const selectedTemplate = useMemo(
    () => getTemplateById(selectedTemplateId),
    [selectedTemplateId]
  );

  const totalShots = selectedTemplate.slots.length;

  const handleStartCamera = async () => {
    if (!videoRef.current) return;

    try {
      setIsStarting(true);
      setError('');

      const mediaStream = await startVideoStream(videoRef.current);
      setStream(mediaStream);
      setIsCameraReady(true);
    } catch (err) {
      console.error(err);
      setError('Camera could not be accessed. Please allow camera permission in your browser.');
    } finally {
      setIsStarting(false);
    }
  };

  const handleStopCamera = () => {
    stopVideoStream(stream);
    setStream(null);
    setIsCameraReady(false);
    setIsSessionRunning(false);
    setCountdown(null);
    setCurrentShot(null);
    setCapturedShots([]);
  };

  const startPhotoSession = async () => {
    if (!videoRef.current || !isCameraReady || isSessionRunning) return;

    try {
      setIsSessionRunning(true);
      setError('');
      setCapturedShots([]);

      const shots: string[] = [];

      for (let shotIndex = 1; shotIndex <= totalShots; shotIndex++) {
        setCurrentShot(shotIndex);

        for (const value of [3, 2, 1]) {
          setCountdown(value);
          await sleep(1000);
        }

        setCountdown(null);
        await sleep(180);

        const shot = captureSingleFrame(videoRef.current);
        shots.push(shot);
        setCapturedShots([...shots]);

        await sleep(500);
      }

      setCurrentShot(null);

      const finalDataUrl = await generatePhotoStrip(shots, selectedTemplate);

      await saveLastPhoto({
        dataUrl: finalDataUrl,
        templateId: selectedTemplate.id,
        templateName: selectedTemplate.name,
        layoutType: selectedTemplate.layoutType,
        capturedAt: new Date().toISOString(),
      });

      router.push('/preview');
    } catch (err) {
      console.error(err);
      setError('Failed to generate the photo strip.');
    } finally {
      setCountdown(null);
      setCurrentShot(null);
      setIsSessionRunning(false);
    }
  };

  useEffect(() => {
    return () => {
      stopVideoStream(stream);
    };
  }, [stream]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="relative overflow-hidden rounded-2xl bg-black">
          <video
            ref={videoRef}
            className="aspect-[3/4] w-full object-cover"
            playsInline
            muted
            autoPlay
          />

          {!isCameraReady && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-950/80 p-6 text-center text-white">
              <div>
                <div className="text-xl font-semibold">Camera Preview</div>
                <div className="mt-2 text-sm text-gray-300">
                  Start the camera first, then begin the {totalShots}-shot photobooth session.
                </div>
              </div>
            </div>
          )}

          <CountdownOverlay
            value={countdown}
            shotNumber={currentShot}
            totalShots={totalShots}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          {!isCameraReady ? (
            <button
              onClick={handleStartCamera}
              disabled={isStarting}
              className="rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
            >
              {isStarting ? 'Starting...' : 'Start Camera'}
            </button>
          ) : (
            <>
              <button
                onClick={startPhotoSession}
                disabled={isSessionRunning}
                className="rounded-2xl bg-pink-600 px-5 py-3 text-sm font-semibold text-white hover:bg-pink-500 disabled:opacity-50"
              >
                {isSessionRunning
                  ? `Capturing ${totalShots} Photos...`
                  : `Start ${totalShots}-Shot Session`}
              </button>

              <button
                onClick={handleStopCamera}
                disabled={isSessionRunning}
                className="rounded-2xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Stop Camera
              </button>
            </>
          )}
        </div>

        {error ? (
          <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="mt-6">
          <div className="mb-3 text-sm font-bold text-gray-900">Captured Shots</div>

          <div
            className={`grid gap-3 ${
              totalShots <= 4 ? 'grid-cols-4' : 'grid-cols-5'
            }`}
          >
            {Array.from({ length: totalShots }).map((_, index) => (
              <div
                key={index}
                className="aspect-[3/4] overflow-hidden rounded-2xl border border-dashed border-gray-300 bg-gray-50"
              >
                {capturedShots[index] ? (
                  <img
                    src={capturedShots[index]}
                    alt={`Shot ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs font-semibold text-gray-400">
                    Shot {index + 1}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">Template Selection</h2>
        <p className="mt-2 text-sm text-gray-600">
          Choose the photobooth template first. The app will take {totalShots} photos
          automatically and compose them into the selected strip layout.
        </p>

        <div className="mt-6">
          <TemplateSelector
            templates={PHOTO_TEMPLATES}
            selectedTemplateId={selectedTemplateId}
            onChange={setSelectedTemplateId}
          />
        </div>

        <div className="mt-8 rounded-2xl bg-gray-50 p-4">
          <div className="text-sm font-bold text-gray-900">Selected Template</div>
          <div className="mt-2 text-sm text-gray-600">
            <div>
              <span className="font-semibold text-gray-900">Name:</span> {selectedTemplate.name}
            </div>
            <div className="mt-1">
              <span className="font-semibold text-gray-900">Layout:</span>{' '}
              {selectedTemplate.layoutType}
            </div>
            <div className="mt-1">
              <span className="font-semibold text-gray-900">Canvas:</span>{' '}
              {selectedTemplate.canvasWidth} × {selectedTemplate.canvasHeight}
            </div>
            <div className="mt-1">
              <span className="font-semibold text-gray-900">Total Shots:</span> {totalShots}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-blue-50 p-4">
          <div className="text-sm font-bold text-blue-900">Flow</div>
          <ul className="mt-2 space-y-2 text-sm text-blue-800">
            <li>• Select template</li>
            <li>• Start camera</li>
            <li>• Start {totalShots}-shot session</li>
            <li>• Automatic countdown for each shot</li>
            <li>• Final strip is generated and sent to preview</li>
          </ul>
        </div>
      </div>
    </div>
  );
}