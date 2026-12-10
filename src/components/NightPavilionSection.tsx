import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CAFE_INFO, OPERATION_PILLARS, RHYTHM_SLOTS } from '../data/cafeData';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

export function NightPavilionSection() {
  const [activeSlotId, setActiveSlotId] = useState<string>(RHYTHM_SLOTS[3].id);

  const activeSlot = RHYTHM_SLOTS.find((slot) => slot.id === activeSlotId) ?? RHYTHM_SLOTS[0];
  const isHeroPavilionImage = activeSlot.image === CAFE_INFO.images.heroPavilion;

  return (
    <section
      id="khong-gian"
      className="relative bg-[#131412] text-[#F5F2EB] py-20 lg:py-28 scroll-mt-16 overflow-x-clip"
    >
      {/* Subtle Architectural Lantern Ambient Wash (Low-Contrast Warmth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[560px] h-[560px] rounded-full bg-[#B56B2D]/[0.07] blur-[120px] -translate-y-1/3 translate-x-1/4"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Section Intro */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.06em] text-[#DBA76B]">
              1% Coffee 24h · Không gian &amp; Hoạt động kinh doanh
            </p>
            <h2 className="mt-3.5 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-[#FCFBF8] text-balance">
              Một tổ hợp cà phê mở, sống động từ{' '}
              <em className="italic font-normal text-[#DBA76B]">bình minh đến 3 giờ sáng.</em>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#C8C3B9] max-w-md leading-relaxed tracking-[0.01em]">
            Lấy cảm hứng từ kiến trúc khung thép đen – gỗ mộc – gạch bông gió tại số 8 Lý Thái Tổ,
            1% Coffee đáp ứng trọn vẹn từ ly cà phê nhanh buổi sáng đến những sự kiện lớn của cộng
            đồng Cần Thơ.
          </p>
        </ScrollReveal>

        {/* 24-Hour Operational Rhythm Interactive Switcher */}
        <div className="mt-12">
          <div
            role="tablist"
            aria-label="Khung giờ hoạt động 24 giờ của 1% Coffee"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {RHYTHM_SLOTS.map((slot) => {
              const isSelected = slot.id === activeSlot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlotId(slot.id)}
                  className={`text-left px-5 py-4 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DBA76B] ${
                    isSelected
                      ? 'bg-[#1F3D2F] border-[#35634D] text-[#FCFBF8] shadow-[0_12px_28px_-14px_rgba(31,61,47,0.85)]'
                      : 'bg-[#1C1E1B] border-[#2B2D28] text-[#B9B4A9] hover:border-[#4A4C45] hover:text-[#FCFBF8]'
                  }`}
                >
                  <span
                    className={`block font-mono text-xs tabular-nums ${
                      isSelected ? 'text-[#DBA76B]' : 'opacity-80'
                    }`}
                  >
                    {slot.hours}
                  </span>
                  <span className="mt-1.5 block font-display text-lg font-medium whitespace-nowrap truncate">
                    {slot.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Time-of-Day Showcase Panel */}
          <div
            role="tabpanel"
            className="mt-6 bg-[#1C1E1B] border border-[#2B2D28] rounded-2xl overflow-hidden shadow-[0_28px_70px_-32px_rgba(0,0,0,0.65)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlot.id}
                initial={{ opacity: 0.35, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.35, y: -4 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-6 p-6 sm:p-8 lg:p-11 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs tabular-nums text-[#DBA76B]">
                      {activeSlot.hours} · {activeSlot.label}
                    </p>
                    <h3 className="mt-3.5 font-display text-2xl sm:text-[1.85rem] font-semibold leading-[1.2] text-[#FCFBF8] text-balance">
                      {activeSlot.headline}
                    </h3>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#C8C3B9] leading-[1.7] tracking-[0.01em]">
                      {activeSlot.description}
                    </p>

                    <ul className="mt-7 space-y-3.5">
                      {activeSlot.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-[#EAE5DC] leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#DBA76B] shrink-0 mt-1"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 pt-6 border-t border-[#2B2D28] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#9C978D]">Gợi ý khung giờ này</p>
                      <p className="mt-1 text-sm font-semibold text-[#FCFBF8]">
                        {activeSlot.recommendedDrink}
                      </p>
                    </div>

                    <a
                      href="#dat-ban"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#DBA76B] hover:text-[#FCFBF8] border border-[#2B2D28] hover:border-[#DBA76B]/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Đặt chỗ trước</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[460px] bg-[#131412]">
                  <ResilientImage
                    src={activeSlot.image}
                    alt={activeSlot.imageAlt}
                    fallbackTitle={activeSlot.label}
                    className={`w-full h-full object-cover ${
                      isHeroPavilionImage ? 'object-[76%_50%]' : 'object-center'
                    }`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#131412]/80 via-[#131412]/25 to-transparent px-6 py-4 pointer-events-none">
                    <p className="font-mono text-[11px] text-[#EAE5DC]/90 tabular-nums">
                      1% Coffee 24h · {activeSlot.hours}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 3 Core Business Operations Pillars */}
        <div className="mt-16 pt-14 border-t border-[#2B2D28] grid grid-cols-1 md:grid-cols-3 gap-10">
          {OPERATION_PILLARS.map((pillar, idx) => (
            <ScrollReveal key={pillar.index} delay={idx * 0.08} className="flex flex-col">
              <p className="font-display text-3xl font-normal italic text-[#DBA76B] leading-none">
                {pillar.index}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#FCFBF8] leading-snug">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#9C978D]">{pillar.metric}</p>
              <p className="mt-3.5 text-sm text-[#C8C3B9] leading-relaxed tracking-[0.01em]">
                {pillar.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
