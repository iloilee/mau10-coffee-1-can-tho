import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GalleryPhoto } from '../data/cafeData';
import { stepGalleryIndex } from '../utils/cafeLogic';
import { ResilientImage } from './ResilientImage';

interface SpaceLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function SpaceLightbox({
  photos,
  activeIndex,
  onChangeIndex,
  onClose,
}: SpaceLightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const current = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex(stepGalleryIndex(activeIndex, 1, photos.length));
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex(stepGalleryIndex(activeIndex, -1, photos.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, photos.length, onChangeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          key="space-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Trình xem ảnh không gian 1% Coffee: ${current.title}`}
          className="fixed inset-0 z-50 bg-[#131412]/98 flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs text-[#C8C3B9] min-w-0">
              <span className="font-mono tabular-nums text-[#DBA76B] shrink-0">
                0{activeIndex + 1} / 0{photos.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{current.zone}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline font-mono text-[11px] text-[#9C978D] shrink-0">
                {current.timeNote}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chế độ xem ảnh toàn màn hình"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FCFBF8] bg-[#1C1E1B] hover:bg-[#2B2D28] border border-[#2B2D28] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DBA76B]"
            >
              <span>Đóng</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="max-w-[1160px] w-full mx-auto my-4 flex-1 min-h-0 flex items-center justify-center gap-3 sm:gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onChangeIndex(stepGalleryIndex(activeIndex, -1, photos.length))}
              aria-label="Ảnh trước"
              className="w-11 h-11 rounded-full bg-[#1C1E1B] hover:bg-[#2B2D28] border border-[#2B2D28] text-[#FCFBF8] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DBA76B]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative flex-1 h-full max-h-[68vh] rounded-2xl overflow-hidden bg-[#1C1E1B] border border-[#2B2D28] shadow-2xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0.25, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25, scale: 0.99 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <ResilientImage
                    src={current.src}
                    alt={current.alt}
                    fallbackTitle={current.title}
                    className={`w-full h-full object-cover ${current.objectPosition ?? 'object-center'}`}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#131412]/90 via-[#131412]/45 to-transparent px-5 sm:px-7 pt-14 pb-5">
                <h3 className="font-display text-lg sm:text-2xl font-semibold text-[#FCFBF8]">
                  {current.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#D6D0C5] max-w-2xl leading-relaxed">
                  {current.caption}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onChangeIndex(stepGalleryIndex(activeIndex, 1, photos.length))}
              aria-label="Ảnh tiếp theo"
              className="w-11 h-11 rounded-full bg-[#1C1E1B] hover:bg-[#2B2D28] border border-[#2B2D28] text-[#FCFBF8] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DBA76B]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            className="max-w-[1160px] w-full mx-auto flex items-center justify-center gap-2.5 overflow-x-auto pb-1"
            onClick={(e) => e.stopPropagation()}
          >
            {photos.map((photo, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`Xem ảnh ${idx + 1}: ${photo.title}`}
                  aria-current={selected ? 'true' : undefined}
                  className={`relative w-16 sm:w-20 h-11 sm:h-13 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    selected
                      ? 'border-[#DBA76B] opacity-100 scale-[1.03]'
                      : 'border-transparent opacity-55 hover:opacity-85'
                  }`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className={`w-full h-full object-cover ${photo.objectPosition ?? 'object-center'}`}
                  />
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
