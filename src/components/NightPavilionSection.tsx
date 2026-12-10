import { useState } from 'react';
import { ArrowRight, Check, Images, Maximize2, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_PHOTOS, OPERATION_PILLARS, SPACE_ZONES } from '../data/cafeData';
import { DayNightCompare } from './DayNightCompare';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';
import { SpaceLightbox } from './SpaceLightbox';

type SpaceViewMode = 'zones' | 'compare';

export function NightPavilionSection() {
  const [viewMode, setViewMode] = useState<SpaceViewMode>('zones');
  const [activeZoneId, setActiveZoneId] = useState<string>(SPACE_ZONES[3].id);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeZone = SPACE_ZONES.find((zone) => zone.id === activeZoneId) ?? SPACE_ZONES[0];

  return (
    <section
      id="khong-gian"
      className="relative bg-[#131412] text-[#F5F2EB] py-20 lg:py-24 scroll-mt-16 overflow-x-clip"
    >
      {/* Subtle Architectural Lantern Ambient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-[#B56B2D]/[0.07] blur-[120px] -translate-y-1/3 translate-x-1/4"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Section Intro & Interactive View Switcher */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.06em] text-[#DBA76B]">
              1% Coffee 24h · 4 Khu vực không gian &amp; Hoạt động kinh doanh
            </p>
            <h2 className="mt-3.5 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-[#FCFBF8] text-balance">
              Một tổ hợp cà phê mở, sống động từ{' '}
              <em className="italic font-normal text-[#DBA76B]">bình minh đến 3 giờ sáng.</em>
            </h2>
          </div>

          {/* Mode Toggle: 4 Zones vs Day/Night Comparison */}
          <div className="flex flex-col sm:items-end gap-3">
            <div
              role="tablist"
              aria-label="Chế độ khám phá không gian 1% Coffee"
              className="inline-flex items-center gap-1 p-1 bg-[#1C1E1B] border border-[#2B2D28] rounded-xl"
            >
              {(
                [
                  { id: 'zones', label: '4 Khu vực không gian', icon: Images },
                  { id: 'compare', label: 'So sánh Ngày ↔ Đêm', icon: SlidersHorizontal },
                ] as const
              ).map((tab) => {
                const active = viewMode === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setViewMode(tab.id)}
                    className={`relative inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DBA76B] ${
                      active ? 'text-[#FCFBF8]' : 'text-[#B9B4A9] hover:text-[#FCFBF8]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="space-mode-indicator"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-0 bg-[#1F3D2F] border border-[#35634D] rounded-lg"
                        aria-hidden="true"
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5 text-[#DBA76B]" aria-hidden="true" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#9C978D] sm:text-right">
              Số 8 Lý Thái Tổ · Khung thép đen, gỗ mộc &amp; gạch bông gió
            </p>
          </div>
        </ScrollReveal>

        {/* Main Interactive Showcase Area */}
        <div className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            {viewMode === 'compare' ? (
              <motion.div
                key="compare-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                <DayNightCompare onOpenLightbox={(idx) => setLightboxIndex(idx)} />
              </motion.div>
            ) : (
              <motion.div
                key="zones-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* 4 Interactive Zone Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="Chọn 1 trong 4 khu vực không gian tại 1% Coffee"
                  className="grid grid-cols-2 lg:grid-cols-4 gap-3"
                >
                  {SPACE_ZONES.map((zone) => {
                    const isSelected = zone.id === activeZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveZoneId(zone.id)}
                        className={`relative text-left px-5 py-4 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DBA76B] ${
                          isSelected
                            ? 'border-[#35634D] text-[#FCFBF8]'
                            : 'bg-[#1C1E1B] border-[#2B2D28] text-[#B9B4A9] hover:border-[#4A4C45] hover:text-[#FCFBF8]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="space-zone-active-bg"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-0 bg-[#1F3D2F] rounded-[11px] shadow-[0_12px_28px_-14px_rgba(31,61,47,0.85)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10 flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
                          <span className={isSelected ? 'text-[#DBA76B]' : 'opacity-80'}>
                            {zone.index} · {zone.hours}
                          </span>
                        </span>
                        <span className="relative z-10 mt-1.5 block font-display text-lg font-medium whitespace-nowrap truncate">
                          {zone.label}
                        </span>
                        <span
                          className={`relative z-10 mt-1 block text-xs truncate ${
                            isSelected ? 'text-[#EAE5DC]/80' : 'text-[#8D887E]'
                          }`}
                        >
                          {zone.capacity}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Zone Architectural Showcase Card */}
                <div
                  role="tabpanel"
                  className="mt-6 bg-[#1C1E1B] border border-[#2B2D28] rounded-2xl overflow-hidden shadow-[0_28px_70px_-32px_rgba(0,0,0,0.65)]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeZone.id}
                      initial={{ opacity: 0.35, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0.35, y: -4 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                    >
                      <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tabular-nums text-[#DBA76B]">
                            <span>{activeZone.hours}</span>
                            <span aria-hidden="true">·</span>
                            <span>{activeZone.label}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#C8C3B9] font-sans">{activeZone.atmosphere}</span>
                          </div>

                          <h3 className="mt-3.5 font-display text-2xl sm:text-[1.85rem] font-semibold leading-[1.2] text-[#FCFBF8] text-balance">
                            {activeZone.headline}
                          </h3>
                          <p className="mt-4 text-sm sm:text-[15px] text-[#C8C3B9] leading-[1.7] tracking-[0.01em]">
                            {activeZone.description}
                          </p>

                          <ul className="mt-6 space-y-3">
                            {activeZone.highlights.map((point) => (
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

                        <div className="mt-8 pt-6 border-t border-[#2B2D28] flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <p className="text-xs text-[#9C978D]">Gợi ý cho khu vực này</p>
                            <p className="mt-1 text-sm font-semibold text-[#FCFBF8]">
                              {activeZone.recommendedDrink}
                            </p>
                          </div>

                          <a
                            href="#dat-ban"
                            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#DBA76B] hover:text-[#FCFBF8] border border-[#2B2D28] hover:border-[#DBA76B]/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>Đặt chỗ khu này</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        </div>
                      </div>

                      {/* Interactive Architectural Photo with Crossfade Zoom & Fullscreen Lightbox Trigger */}
                      <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[460px] bg-[#131412] overflow-hidden group">
                        <motion.div
                          initial={{ scale: 1.05 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full h-full"
                        >
                          <ResilientImage
                            src={activeZone.image}
                            alt={activeZone.imageAlt}
                            fallbackTitle={activeZone.label}
                            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                              activeZone.objectPosition ?? 'object-center'
                            }`}
                          />
                        </motion.div>

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#131412]/88 via-[#131412]/35 to-transparent px-5 sm:px-6 pt-14 pb-4 flex items-end justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-mono text-[11px] text-[#DBA76B] tabular-nums">
                              {activeZone.capacity}
                            </p>
                            <p className="mt-0.5 text-xs text-[#EAE5DC]/90 truncate">
                              1% Coffee 24h · {activeZone.label}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => setLightboxIndex(activeZone.galleryIndex)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FCFBF8] bg-[#131412]/85 hover:bg-[#1F3D2F] border border-[#FCFBF8]/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DBA76B]"
                          >
                            <Maximize2 className="w-3.5 h-3.5 text-[#DBA76B]" aria-hidden="true" />
                            <span>Xem toàn màn hình</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact 6-Photo Gallery Strip for Quick Lightbox Browsing */}
          <ScrollReveal delay={0.08} className="mt-6">
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-xs text-[#B9B4A9]">
                Bộ ảnh không gian &amp; pha chế <span aria-hidden="true">·</span>{' '}
                <span className="font-mono tabular-nums text-[#DBA76B]">
                  {GALLERY_PHOTOS.length} ảnh
                </span>{' '}
                — chạm để xem toàn màn hình
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="text-xs font-semibold text-[#DBA76B] hover:text-[#FCFBF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Mở thư viện ảnh
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
              {GALLERY_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Phóng to ảnh: ${photo.title}`}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#1C1E1B] border border-[#2B2D28] hover:border-[#DBA76B]/70 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DBA76B]"
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 ${
                      photo.objectPosition ?? 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131412]/85 via-[#131412]/25 to-transparent group-hover:from-[#131412]/72 transition-colors" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 text-left text-[11px] font-medium text-[#FCFBF8] truncate drop-shadow-xs">
                    {photo.zone}
                  </span>
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* 3 Core Business Operations Pillars */}
        <div className="mt-14 pt-12 border-t border-[#2B2D28] grid grid-cols-1 md:grid-cols-3 gap-10">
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

      {/* Fullscreen Editorial Lightbox */}
      <SpaceLightbox
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
