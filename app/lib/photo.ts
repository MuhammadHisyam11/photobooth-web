import type { PhotoTemplate, SlotRect } from '../types/photobooth';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function drawImageCoverSafe(
  ctx: CanvasRenderingContext2D,
  img: CanvasImageSource,
  target: SlotRect,
  sourceWidth: number,
  sourceHeight: number
) {
  const imageRatio = sourceWidth / sourceHeight;
  const targetRatio = target.width / target.height;

  let sx = 0;
  let sy = 0;
  let sWidth = sourceWidth;
  let sHeight = sourceHeight;

  if (imageRatio > targetRatio) {
    sWidth = sourceHeight * targetRatio;
    sx = (sourceWidth - sWidth) / 2;
  } else {
    sHeight = sourceWidth / targetRatio;
    sy = (sourceHeight - sHeight) / 2;
  }

  ctx.drawImage(
    img,
    sx,
    sy,
    sWidth,
    sHeight,
    target.x,
    target.y,
    target.width,
    target.height
  );
}

export function captureSingleFrame(video: HTMLVideoElement): string {
  const canvas = document.createElement('canvas');
  const width = video.videoWidth || 1280;
  const height = video.videoHeight || 720;

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context is not available');
  }

  ctx.drawImage(video, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', 0.92);
}

export async function generatePhotoStrip(
  shots: string[],
  template: PhotoTemplate
): Promise<string> {
  if (shots.length !== template.slots.length) {
    throw new Error(
      `Expected ${template.slots.length} shots, but received ${shots.length}`
    );
  }

  const canvas = document.createElement('canvas');
  canvas.width = template.canvasWidth;
  canvas.height = template.canvasHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context is not available');
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < template.slots.length; i++) {
    const slot = template.slots[i];
    const shotImage = await loadImage(shots[i]);

    drawImageCoverSafe(
      ctx,
      shotImage,
      slot,
      shotImage.naturalWidth,
      shotImage.naturalHeight
    );
  }

  const frameImage = await loadImage(template.frameUrl);
  ctx.drawImage(frameImage, 0, 0, template.canvasWidth, template.canvasHeight);

  return canvas.toDataURL('image/png');
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  link.click();
}