import React, {
  useState,
  useCallback,
  useEffect,
} from 'react';

import Header from './components/Header';
import ScreenshotGrid from './components/ScreenshotGrid';
import type { Screenshot } from './types';

import { generateId } from './utils/storage';
import './App.css';

const App: React.FC = () => {
  const [screenshots, setScreenshots] = useState<Screenshot[]>([]);

useEffect(() => {
  console.log(
    'SCREENSHOTS:',
    screenshots.length
  );

  window.snapShelf.setUnsavedCount(
    screenshots.length
  );
}, [screenshots]);

  const handlePaste = useCallback(
    (event: React.ClipboardEvent<HTMLDivElement>) => {
      const items = event.clipboardData.items;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];

        if (item.type.startsWith('image')) {
          const file = item.getAsFile();

          if (file) {
            const reader = new FileReader();

            reader.onload = () => {
              const imageData = reader.result as string;

              const newScreenshot: Screenshot = {
                id: generateId(),
                dataUrl: imageData,
                createdAt: Date.now(),
              };

              setScreenshots((prev) => [
                newScreenshot,
                ...prev,
              ]);
            };

            reader.readAsDataURL(file);
          }
        }
      }
    },
    []
  );

  const handleDelete = useCallback((id: string) => {
    setScreenshots((prev) =>
      prev.filter((s) => s.id !== id)
    );
  }, []);

  const handleCopy = useCallback(async (dataUrl: string) => {
    try {
      const blob = await (await fetch(dataUrl)).blob();

      await navigator.clipboard.write([
        new ClipboardItem({
          [blob.type]: blob,
        }),
      ]);
    } catch (err) {
      console.error('Failed to copy image:', err);
    }
  }, []);

  const handleSaveAs = useCallback((dataUrl: string) => {
    const link = document.createElement('a');

    link.href = dataUrl;
    link.download = `snapshelf-${Date.now()}.png`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);


  return (
    <div
      className="app"
      onPaste={handlePaste}
      tabIndex={0}
    >
      <div className="app-container">
<Header />

        <ScreenshotGrid
          screenshots={screenshots}
          onDelete={handleDelete}
          onCopy={handleCopy}
          onSaveAs={handleSaveAs}
        />
      </div>
    </div>
  );
};

export default App;