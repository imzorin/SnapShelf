// types/index.ts
export interface Screenshot {
  id: string;
  dataUrl: string;
  filePath?: string;
  createdAt: number;
}

export interface ScreenshotStats {
  total: number;
  lastAddedCount: number;
}