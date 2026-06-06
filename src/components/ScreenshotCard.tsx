import React, { useState } from 'react';
import type { Screenshot } from '../types';

interface ScreenshotCardProps {
  screenshot: Screenshot;
  onDelete: (id: string) => void;
  onCopy: (dataUrl: string) => void;
  onSaveAs: (dataUrl: string) => void;
}

const ScreenshotCard: React.FC<ScreenshotCardProps> = ({
  screenshot,
  onDelete,
  onCopy,
  onSaveAs,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopy = async () => {
    await onCopy(screenshot.dataUrl);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 1500);
  };

  const formattedDate = new Date(screenshot.createdAt).toLocaleDateString(
    'en-US',
    {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }
  );

  return (
    <div className="screenshot-card">
      <div className="card-image-container">
        {!imageLoaded && <div className="image-placeholder" />}
<img
  src={screenshot.dataUrl}
  alt="Screenshot"
  className="card-image"
  draggable={true}
  onDragStart={() => {
    console.log('DRAG EVENT FIRED');

    window.snapShelf.startDrag(
      screenshot.dataUrl
    );
  }}
  onLoad={() => setImageLoaded(true)}
  style={{ opacity: imageLoaded ? 1 : 0 }}
/>
      </div>

      <div className="card-overlay">
        <div className="card-actions">

          {/* Save As */}
          <button
            className="card-action-btn save-btn"
            onClick={() => onSaveAs(screenshot.dataUrl)}
            title="Save As"
          >
            💾
          </button>

          {/* Copy */}
          <button
            className="card-action-btn copy-btn"
            onClick={handleCopy}
            title="Copy to clipboard"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect
                x="6"
                y="3"
                width="9"
                height="12"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M3 12V4C3 3.44772 3.44772 3 4 3H6"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>

          {/* Delete */}
          <button
            className="card-action-btn delete-btn"
            onClick={() => onDelete(screenshot.id)}
            title="Delete screenshot"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M3 5H15"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M7 2H11"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M6 8V14"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M12 8V14"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <rect
                x="4"
                y="5"
                width="10"
                height="11"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>

        {copySuccess && (
          <div className="copy-toast">
            Copied!
          </div>
        )}

        <div className="card-date">
          {formattedDate}
        </div>
      </div>
    </div>
  );
};

export default ScreenshotCard;