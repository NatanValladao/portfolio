import { useEffect, useRef } from 'react';
import type { PortfolioContent } from '../data/portfolio';

interface LightboxModalProps {
  src: string | null;
  caption: string;
  ui: PortfolioContent['ui']['lightbox'];
  onClose: () => void;
}

export function LightboxModal({ src, caption, ui, onClose }: LightboxModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (src) {
      closeRef.current?.focus();
    }
  }, [src]);

  if (!src) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={caption || ui.defaultAria}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-inner">
        <img src={src} alt={caption} />
        <div className="lightbox-bar">
          <span>{caption}</span>
          <button ref={closeRef} type="button" className="rule-link" onClick={onClose}>
            {ui.close}
          </button>
        </div>
      </div>
    </div>
  );
}
