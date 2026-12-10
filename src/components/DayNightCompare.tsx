import { useRef, useState, type PointerEvent } from 'react';
import { Maximize2, Moon, MoveHorizontal, Sun } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { clampComparisonPercent } from '../utils/cafeLogic';
import { ResilientImage } from './ResilientImage';

interface DayNightCompareProps {
  onOpenLightbox: (galleryIndex: number) => void;
}

export function DayNightCompare({ onOpenLightbox }: DayNightCompareProps) {
  const [percent, setPercent] = useState<number>(52);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(clampComparisonPercent(raw));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
  };

  return (
    <div className="bg-[#1C1E1B] border border-[#2B2D28] rounded-2xl overflow-hidden shadow-[0_28px_70px_-32px_rgba(0,0,0,0.65)]">
      {/* Interactive Split Comparison Viewport */}
      <div
        ref={frameRef}
        data-testid="day-night-compare"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[540px] bg-[#131412] select-none touch-none cursor-ew-resize overflow-hidden"
      >
        {/* Base Layer: Night 24h Pavilion */}
        <ResilientImage
          src={CAFE_INFO.images.nightPavilion}
          alt="Không gian 1% Coffee 24h ấm áp dưới ánh đèn vàng vào ban đêm"
          fallbackTitle="Đêm 24h"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Clipped Foreground Layer: Daytime Sunlit Pavilion */}
        <div
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          className="absolute inset-0 pointer-events-none"
        >
          <ResilientImage
            src={CAFE_INFO.images.heroPavilion}
            alt="Mặt tiền khung thép đen và gạch bông gió đón nắng sáng tại 1% Coffee Cần Thơ"
            fallbackTitle="Ban ngày"
            className="w-full h-full object-cover object-[76%_50%]"
          />
        </div>

        {/* Measured Top Edge Labels */}
        <div className="absolute inset-x-0 top-0 p-4 sm:p-5 flex items-center justify-between gap-3 pointer-events-none">
          <div className="px-3.5 py-1.5 rounded-lg bg-[#131412]/78 border border-[#FCFBF8]/15 text-[#FCFBF8] text-xs font-medium inline-flex items-center gap-2">
            <Sun className="w-3.5 h-3.5 text-[#DBA76B]" aria-hidden="true" />
            <span>Ban ngày · 08:00</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-lg bg-[#131412]/78 border border-[#FCFBF8]/15 text-[#FCFBF8] text-xs font-medium inline-flex items-center gap-2">
            <Moon className="w-3.5 h-3.5 text-[#DBA76B]" aria-hidden="true" />
            <span>Đêm 24h · 01:00</span>
          </div>
        </div>

        {/* Copper-Brass Vertical Divider & Handle */}
        <div
          aria-hidden="true"
          style={{ left: `${percent}%` }}
          className="absolute inset-y-0 -translate-x-1/2 pointer-events-none flex items-center justify-center"
        >
          <div className="w-[2px] h-full bg-[#DBA76B] shadow-[0_0_16px_rgba(219,167,107,0.65)]" />
          <div
            className={`absolute w-11 h-11 rounded-full bg-[#131412] border-2 border-[#DBA76B] text-[#FCFBF8] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-transform duration-150 ${
              dragging ? 'scale-110' : 'scale-100'
            }`}
          >
            <MoveHorizontal className="w-4 h-4 text-[#DBA76B]" strokeWidth={2} />
          </div>
        </div>

        {/* Bottom Caption Bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#131412]/85 via-[#131412]/35 to-transparent px-5 sm:px-7 pt-12 pb-4 flex flex-wrap items-end justify-between gap-3 pointer-events-none">
          <p className="text-xs sm:text-sm text-[#EAE5DC]">
            Kéo thanh trượt để cảm nhận sự chuyển đổi không khí từ bình minh đến đêm 24/24 tại Số 8 Lý Thái Tổ.
          </p>
          <span className="font-mono text-xs tabular-nums text-[#DBA76B]">
            Ngày {percent}% · Đêm {100 - percent}%
          </span>
        </div>
      </div>

      {/* Accessible Slider & Preset Controls Bar */}
      <div className="p-5 sm:p-6 border-t border-[#2B2D28] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <label
            htmlFor="day-night-range"
            className="text-xs font-medium text-[#C8C3B9] whitespace-nowrap shrink-0"
          >
            Điều chỉnh góc nhìn:
          </label>
          <input
            id="day-night-range"
            type="range"
            min={5}
            max={95}
            value={percent}
            onChange={(e) => setPercent(clampComparisonPercent(Number(e.target.value)))}
            aria-label="So sánh không gian ban ngày và ban đêm 24h"
            className="w-full max-w-md accent-[#DBA76B] cursor-pointer"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPercent(85)}
            className="px-3 py-2 text-xs font-semibold text-[#EAE5DC] bg-[#131412] hover:bg-[#252823] border border-[#2B2D28] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Nắng sáng
          </button>
          <button
            type="button"
            onClick={() => setPercent(50)}
            className="px-3 py-2 text-xs font-semibold text-[#EAE5DC] bg-[#131412] hover:bg-[#252823] border border-[#2B2D28] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cân bằng 50/50
          </button>
          <button
            type="button"
            onClick={() => setPercent(15)}
            className="px-3 py-2 text-xs font-semibold text-[#EAE5DC] bg-[#131412] hover:bg-[#252823] border border-[#2B2D28] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ánh đèn đêm
          </button>
          <button
            type="button"
            onClick={() => onOpenLightbox(percent >= 50 ? 0 : 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#131412] bg-[#DBA76B] hover:bg-[#E5B883] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Xem toàn màn hình</span>
          </button>
        </div>
      </div>
    </div>
  );
}
