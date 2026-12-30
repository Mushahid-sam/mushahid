import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ResearchFigure } from '../data/portfolio';

interface LightboxModalProps {
  figure: ResearchFigure | null;
  onClose: () => void;
}

export function LightboxModal({ figure, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!figure) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [figure, onClose]);

  if (!figure) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={figure.label}
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/90 p-4 sm:p-6 md:p-10 animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col bg-white rounded-lg border border-[#DCE3EA] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#DCE3EA] bg-[#F4F6F8] px-4 py-3 sm:px-5">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#173B5E]">
            {figure.label}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enlarged figure"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE3EA] bg-white text-[#263445] hover:bg-[#10243A] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-white p-3 sm:p-5 flex items-center justify-center">
          <img
            src={figure.src}
            alt={figure.alt}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="border-t border-[#DCE3EA] bg-white px-4 py-3 sm:px-5">
          <p className="text-[13px] leading-relaxed text-[#516173]">{figure.caption}</p>
        </div>
      </div>
    </div>
  );
}
