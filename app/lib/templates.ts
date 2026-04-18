import type { PhotoTemplate } from '../types/photobooth';

export const PHOTO_TEMPLATES: PhotoTemplate[] = [
  {
    id: 'wedding-vertical',
    name: 'Wedding Vertical',
    layoutType: 'horizontal_4',
    frameUrl: '/templates/wedding-vertical.png',
    thumbnailUrl: '/templates/wedding-vertical.png',
    canvasWidth: 2048,
    canvasHeight: 1365,
    slots: [
      { x: 246, y: 437, width: 263, height: 490 },
      { x: 570, y: 437, width: 263, height: 490 },
      { x: 891, y: 437, width: 266, height: 490 },
      { x: 1215, y: 437, width: 263, height: 490 },
      { x: 1539, y: 437, width: 263, height: 490 },
    ],
  },
  {
    id: 'company-horizontal',
    name: 'Company Horizontal',
    layoutType: 'vertical_4',
    frameUrl: '/templates/company-horizontal.png',
    thumbnailUrl: '/templates/company-horizontal.png',
    canvasWidth: 1365,
    canvasHeight: 2048,
    slots: [
      { x: 460, y: 311, width: 421, height: 276 },
      { x: 460, y: 662, width: 425, height: 280 },
      { x: 462, y: 1031, width: 423, height: 290 },
      { x: 462, y: 1385, width: 423, height: 273 },
    ],
  },
];

export function getTemplateById(id: string) {
  return PHOTO_TEMPLATES.find((item) => item.id === id) ?? PHOTO_TEMPLATES[0];
}