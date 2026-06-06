export {};

declare global {
  interface Window {
    snapShelf: {
      getImages: () => Promise<any[]>;

      startDrag: (
        dataUrl: string
      ) => void;

      setUnsavedCount: (
        count: number
      ) => void;
    };
  }
}