export type LayoutType =
  | 'vertical_4'
  | 'horizontal_4'
  | 'vertical_5'
  | 'horizontal_5';

export interface SlotRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PhotoTemplate {
  id: string;
  name: string;
  layoutType: LayoutType;
  frameUrl: string;
  thumbnailUrl?: string;
  canvasWidth: number;
  canvasHeight: number;
  slots: SlotRect[];
}

export interface SavedPhotoStrip {
  dataUrl: string;
  templateId: string;
  templateName: string;
  layoutType: LayoutType;
  capturedAt: string;
}