interface CountdownOverlayProps {
  value: number | null;
  shotNumber?: number | null;
  totalShots?: number;
}

export default function CountdownOverlay({
  value,
  shotNumber,
  totalShots = 4,
}: CountdownOverlayProps) {
  if (value === null) return null;

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/35">
      {shotNumber !== null && shotNumber !== undefined ? (
        <div className="mb-4 rounded-full bg-white/90 px-5 py-2 text-sm font-bold text-gray-900 shadow-lg">
          Shot {shotNumber} / {totalShots}
        </div>
      ) : null}

      <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/90 text-5xl font-black text-gray-900 shadow-2xl">
        {value}
      </div>
    </div>
  );
}