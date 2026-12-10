import { useMemo, useState } from 'react';
import { ArrowUpRight, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FEATURED_COLLECTIONS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
  type SortOption,
} from '../data/cafeData';
import { filterAndSortMenu, formatVND } from '../utils/cafeLogic';
import { CurtainReveal } from './CurtainReveal';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';
import { TiltCard } from './TiltCard';

interface MenuSectionProps {
  onSelectDrink: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function MenuSection({ onSelectDrink, onQuickAdd }: MenuSectionProps) {
  const [category, setCategory] = useState<MenuCategoryId>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredItems = useMemo(
    () => filterAndSortMenu(MENU_ITEMS, { category, query, sortBy }),
    [category, query, sortBy],
  );

  const handleCollectionJump = (targetCategory: Exclude<MenuCategoryId, 'all'>) => {
    setCategory(targetCategory);
    const board = document.getElementById('bang-thuc-don');
    board?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="thuc-don" className="py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1F3D2F]">
              Thực đơn 1% Coffee · Phục vụ tại bàn, mang đi &amp; giao quanh Hưng Phú
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.3vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.015em] text-[#181613] text-balance">
              Hương vị chuẩn gu cho{' '}
              <em className="italic font-normal text-[#1F3D2F]">mọi khung giờ</em> trong ngày.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#5C574F] max-w-md leading-relaxed">
            Mức giá thân thiện từ 18.000đ đến 55.000đ. Tùy chọn cỡ ly M/L, mức đường và lượng đá
            ngay trên website để nhận nhanh tại quầy hoặc giao tận nơi.
          </p>
        </ScrollReveal>

        {/* 3-Column Featured Visual Collection Strip */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {FEATURED_COLLECTIONS.map((collection, index) => (
            <ScrollReveal key={collection.id} delay={index * 0.08} className="flex">
              <TiltCard maxTilt={3.2} className="flex">
                <article className="group w-full bg-[#FCFBF8] border border-[#DDD5C7] rounded-2xl overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_24px_52px_-24px_rgba(24,22,19,0.25)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE4D9]">
                    <CurtainReveal delay={index * 0.08} className="w-full h-full">
                      <ResilientImage
                        src={collection.image}
                        alt={collection.imageAlt}
                        fallbackTitle={collection.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </CurtainReveal>
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#131412]/50 to-transparent pointer-events-none" />
                    <span className="absolute bottom-3.5 left-5 font-mono text-xs text-[#FCFBF8]/90 tabular-nums">
                      0{index + 1} · {collection.priceRange}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#B56B2D]">{collection.kicker}</p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#181613] leading-snug">
                        {collection.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#5C574F] leading-relaxed">
                        {collection.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EAE4D9]">
                      <button
                        type="button"
                        onClick={() => handleCollectionJump(collection.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F3D2F] hover:text-[#162D22] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2F]"
                      >
                        <span>Xem nhóm món này</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Interactive Artisanal Menu Ledger */}
        <ScrollReveal
          delay={0.06}
          className="mt-16 lg:mt-20 bg-[#FCFBF8] border border-[#DDD5C7] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_18px_50px_-30px_rgba(24,22,19,0.14)] scroll-mt-24"
        >
          <div id="bang-thuc-don" className="scroll-mt-28">
            {/* Ledger Top Header & Filter Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#EAE4D9]">
              {/* Segmented Category Filter Controls with Sliding Indicator */}
              <div
                role="tablist"
                aria-label="Lọc thực đơn theo danh mục"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] rounded-xl"
              >
                {MENU_CATEGORIES.map((tab) => {
                  const isActive = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCategory(tab.id)}
                      className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2F] ${
                        isActive ? 'text-[#FCFBF8]' : 'text-[#5C574F] hover:text-[#181613]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="menu-category-indicator"
                          transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          className="absolute inset-0 bg-[#1F3D2F] rounded-lg shadow-xs"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 sm:w-64">
                  <Search
                    className="w-4 h-4 text-[#5C574F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <label htmlFor="menu-search" className="sr-only">
                    Tìm kiếm món trong thực đơn
                  </label>
                  <input
                    id="menu-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Tìm cà phê muối, trà đào..."
                    className="w-full h-11 pl-10 pr-9 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] placeholder:text-[#8A8276] focus:outline-none focus:bg-white focus:border-[#1F3D2F] transition-colors"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Xóa từ khóa tìm kiếm"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C574F] hover:text-[#181613] cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="relative flex items-center">
                  <SlidersHorizontal
                    className="w-4 h-4 text-[#5C574F] absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <label htmlFor="menu-sort" className="sr-only">
                    Sắp xếp thực đơn
                  </label>
                  <select
                    id="menu-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-11 pl-10 pr-8 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] focus:outline-none focus:bg-white focus:border-[#1F3D2F] cursor-pointer transition-colors"
                  >
                    <option value="featured">Món phổ biến nhất</option>
                    <option value="price_asc">Giá tăng dần</option>
                    <option value="price_desc">Giá giảm dần</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Result Count Summary */}
            <div className="mt-5 flex items-center justify-between text-xs text-[#5C574F]">
              <p className="tabular-nums">
                Hiển thị <span className="font-semibold text-[#181613]">{filteredItems.length}</span>{' '}
                món tại 1% Coffee Cần Thơ
              </p>
              {(category !== 'all' || query.trim() !== '') && (
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    setQuery('');
                    setSortBy('featured');
                  }}
                  className="font-medium text-[#1F3D2F] hover:underline cursor-pointer"
                >
                  Đặt lại bộ lọc
                </button>
              )}
            </div>

            {/* 2-Column Editorial Café Menu Ledger or Empty State */}
            <AnimatePresence mode="wait">
              {filteredItems.length === 0 ? (
                <motion.div
                  key="menu-empty"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-8 bg-[#F5F2EB] border border-[#DDD5C7] rounded-xl p-10 text-center"
                >
                  <p className="font-display text-xl font-semibold text-[#181613]">
                    Không tìm thấy món phù hợp với &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-2 text-sm text-[#5C574F]">
                    Hãy thử tìm bằng từ khóa ngắn hơn như &ldquo;cà phê&rdquo;, &ldquo;trà&rdquo;,
                    &ldquo;cam&rdquo; hoặc xem toàn bộ thực đơn.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('all');
                      setQuery('');
                    }}
                    className="mt-5 px-5 py-2.5 text-sm font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg transition-colors cursor-pointer"
                  >
                    Xem toàn bộ thực đơn
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`${category}-${sortBy}-${query.trim()}`}
                  data-testid="menu-grid"
                  initial={{ opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-2"
                >
                  {filteredItems.map((item) => (
                    <article
                      key={item.id}
                      className="group py-5 border-b border-[#EAE4D9] flex flex-col justify-between gap-4 transition-colors duration-150 hover:bg-[#F5F2EB]/70 -mx-3 px-3 rounded-xl"
                    >
                      <div>
                        {/* Quiet Inline Metadata Row */}
                        <div className="flex items-center justify-between gap-3 text-xs text-[#5C574F]">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="truncate">{item.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{item.servingNote}</span>
                            {item.featured && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-[#B56B2D] whitespace-nowrap shrink-0">
                                  Bán chạy
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Dish Title + Dotted Leader + Tabular Price */}
                        <div className="mt-2 flex items-baseline gap-3">
                          <h3 className="font-display text-lg sm:text-[1.2rem] font-semibold text-[#181613] leading-snug shrink-0 max-w-[70%]">
                            {item.name}
                          </h3>
                          <span
                            aria-hidden="true"
                            className="flex-1 border-b border-dotted border-[#CFC6B8] translate-y-[-3px]"
                          />
                          <span className="font-mono text-base font-medium text-[#181613] tabular-nums shrink-0">
                            {formatVND(item.price)}
                          </span>
                        </div>

                        <p className="mt-2 text-sm text-[#5C574F] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Tasting Notes + Compact Actions Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="text-xs text-[#7D756A] flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                          <span className="italic">Ghi chú vị: {item.tastingNotes}</span>
                          {item.supportsCustomization && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono text-[11px] tabular-nums text-[#5C574F]">
                                Cỡ L +{formatVND(item.sizeUpcharge)}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {item.supportsCustomization && (
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              onClick={() => onSelectDrink(item)}
                              aria-label={`Tùy chỉnh món ${item.name}`}
                              className="px-3 py-1.5 text-xs font-semibold text-[#181613] bg-[#F5F2EB] hover:bg-[#EAE4D9] border border-[#DDD5C7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Tùy chỉnh
                            </motion.button>
                          )}
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onQuickAdd(item)}
                            aria-label={`Thêm ${item.name} vào đơn`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                            <span>Thêm</span>
                          </motion.button>
                        </div>
                      </div>
                    </article>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
