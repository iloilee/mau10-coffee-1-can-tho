import { ArrowDownRight, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CAFE_INFO, KEY_FACTS } from '../data/cafeData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="top" className="relative pt-10 pb-14 lg:pt-14 lg:pb-20 overflow-x-clip">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between py-1 lg:py-3"
          >
            <div>
              <p className="text-xs sm:text-[13px] font-medium text-[#5C574F] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Số 8 Lý Thái Tổ, KDC Hưng Phú, Cần Thơ</span>
                <span aria-hidden="true" className="text-[#B56B2D]">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#1F3D2F] font-medium">
                  {CAFE_INFO.hoursShort}
                </span>
              </p>

              <h1 className="mt-6 font-display text-[clamp(2.55rem,4.4vw,3.95rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#181613] text-balance">
                Cà phê 24 giờ giữa{' '}
                <em className="italic font-normal text-[#1F3D2F]">khu vườn đô thị</em> Cần Thơ.
              </h1>

              <p className="mt-6 text-[15px] sm:text-base leading-[1.72] text-[#5C574F] max-w-[46ch]">
                1% Coffee mang đến không gian mở khung thép – gạch bông gió thoáng đãng tại Hưng Phú.
                Phục vụ xuyên suốt ngày đêm cà phê thượng hạng, trà trái cây, nước ép tươi và món ăn
                nhẹ cho buổi sáng, giờ làm việc, gia đình cùng các sự kiện cộng đồng.
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-[#DDD5C7]">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#thuc-don"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg transition-all duration-150 shadow-[0_10px_24px_-10px_rgba(31,61,47,0.65)] hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2F]"
                >
                  <span>Khám phá thực đơn</span>
                  <ArrowDownRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                </a>

                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#181613] bg-[#FCFBF8] border border-[#DDD5C7] hover:border-[#181613] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2F]"
                >
                  <MapPin className="w-4 h-4 text-[#1F3D2F]" strokeWidth={1.8} aria-hidden="true" />
                  <span>Chỉ đường Google Maps</span>
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-[#5C574F]">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#B56B2D]" aria-hidden="true" />
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="font-mono tabular-nums font-medium text-[#181613] hover:text-[#1F3D2F] underline-offset-4 hover:underline"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                </span>
                <span aria-hidden="true" className="text-[#C7BEB0]">
                  ·
                </span>
                <span>{CAFE_INFO.intersectionNote}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Architectural Showcase Photo */}
          <motion.div
            initial={{ opacity: 0.94, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative min-h-[320px] sm:min-h-[440px] lg:min-h-[550px] rounded-2xl overflow-hidden bg-[#EAE4D9] shadow-[0_28px_64px_-28px_rgba(24,22,19,0.3)] ring-1 ring-[#181613]/8"
          >
            <ResilientImage
              src={CAFE_INFO.images.heroPavilion}
              alt="Không gian kiến trúc khung thép đen, gạch bông gió trắng và sân vườn xanh mát của 1% Coffee 24h tại Hưng Phú, Cần Thơ"
              loading="eager"
              className="w-full h-full lg:h-full object-cover object-[76%_50%]"
            />

            {/* Measured Bottom Contrast Scrim with Architectural Caption */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#131412]/88 via-[#131412]/42 to-transparent px-6 sm:px-7 pt-16 pb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] sm:text-xs tracking-[0.06em] text-[#DBA76B]">
                  {CAFE_INFO.signageName} · {CAFE_INFO.coordinates.display}
                </p>
                <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#FCFBF8]">
                  Mặt tiền rộng góc Lý Thái Tổ – Hoàng Văn Thái · Bãi đậu ô tô &amp; xe máy miễn phí
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Editorial Key Facts Ledger */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#DDD5C7] divide-y sm:divide-y-0 sm:divide-x divide-[#DDD5C7]">
          {KEY_FACTS.map((fact, idx) => (
            <div key={fact.value} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
              <p className="font-mono text-[11px] text-[#B56B2D] tabular-nums">
                0{idx + 1}
              </p>
              <p className="mt-1.5 font-display text-[1.65rem] font-semibold tracking-tight text-[#181613] tabular-nums leading-tight">
                {fact.value}
              </p>
              <p className="mt-1.5 text-sm text-[#5C574F] leading-relaxed">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
