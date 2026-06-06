import React from 'react';
import ScreenshotCard from './ScreenshotCard';
import type { Screenshot } from '../types';

interface ScreenshotGridProps {
  screenshots: Screenshot[];
  onDelete: (id: string) => void;
  onCopy: (dataUrl: string) => void;
  onSaveAs: (dataUrl: string) => void;
}

const ScreenshotGrid: React.FC<ScreenshotGridProps> = ({
  screenshots,
  onDelete,
  onCopy,
  onSaveAs,
}) => {

  if (screenshots.length === 0) {
    return (
      <div className="empty-state">

        <h2 className="empty-title">
          No screenshots yet
        </h2>

        <p className="empty-description">
          Press <kbd>CTRL</kbd> + <kbd>V</kbd> to paste a screenshot
        </p>

        <p
          style={{
            color: '#9CA3AF',
            fontSize: '14px',
            marginTop: '12px'
          }}
        >
          Images are automatically saved and remain after refresh.
        </p>

      </div>
    );
  }

  return (
    <div className="screenshot-grid">
      {screenshots.map((screenshot) => (
        <ScreenshotCard
          key={screenshot.id}
          screenshot={screenshot}
          onDelete={onDelete}
          onCopy={onCopy}
          onSaveAs={onSaveAs}
        />
      ))}
    </div>
  );
};

export default ScreenshotGrid;