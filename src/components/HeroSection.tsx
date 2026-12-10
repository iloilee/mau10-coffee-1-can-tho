import { useRef } from 'react';
import { ArrowDownRight, MapPin, Phone } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CAFE_INFO, KEY_FACTS } from '../data/cafeData';
import { AnimatedCounter } from './AnimatedCounter';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

function renderAnimatedFactValue(index: number, fallback: string) {
  if (index === 0) {
    return (
      <>
        <AnimatedCounter to={24} from={1} duration={0.85} />
        /24 Giờ
      </>
    );
  }
  if (index === 1) {
    return (
      <>
        <AnimatedCounter to={18} from={0} duration={0.75} />k –{' '}
        <AnimatedCounter to={55} from={20} duration={0.95} />k
      </>
    );
  }
  if (index === 2) {
    return (
      <>
        <AnimatedCounter to={4} from={1} duration={0.65} /> Khu vực
      </>
    );
  }
  return fallback;
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle GPU-only parallax shift on the architectural showcase photo
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.12]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative pt-10 pb-14 lg:pt-14 lg:pb-20 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative Column with Staggered Entrance */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1 lg:py-3">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.04, ease: HERO_EASE }}
                className="text-xs sm:text-[13px] font-medium text-[#5C574F] flex flex-wrap items-center gap-x-2.5 gap-y-1"
              >
                <span>Số 8 Lý Thái Tổ, KDC Hưng Phú, Cần Thơ</span>
                <span aria-hidden="true" className="text-[#B56B2D]">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#1F3D2F] font-medium">
                  {CAFE_INFO.hoursShort}
                </span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: HERO_EASE }}
                className="mt-6 font-display text-[clamp(2.55rem,4.4vw,3.95rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#181613] text-balance"
              >
                Cà phê 24 giờ giữa{' '}
                <em className="italic font-normal text-[#1F3D2F]">khu vườn đô thị</em> Cần Thơ.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.18, ease: HERO_EASE }}
                className="mt-6 text-[15px] sm:text-base leading-[1.72] text-[#5C574F] max-w-[46ch]"
              >
                1% Coffee mang đến không gian mở khung thép – gạch bông gió thoáng đãng tại Hưng Phú.
                Phục vụ xuyên suốt ngày đêm cà phê thượng hạng, trà trái cây, nước ép tươi và món ăn
                nhẹ cho buổi sáng, giờ làm việc, gia đình cùng các sự kiện cộng đồng.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.26, ease: HERO_EASE }}
              className="mt-9 pt-7 border-t border-[#DDD5C7]"
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <MagneticButton strength={5}>
                  <a
                    href="#thuc-don"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] active:scale-[0.98] rounded-lg transition-all duration-150 shadow-[0_10px_24px_-10px_rgba(31,61,47,0.65)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2F]"
                  >
                    <span>Khám phá thực đơn</span>
                    <ArrowDownRight className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </MagneticButton>

                <MagneticButton strength={3.5}>
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#181613] bg-[#FCFBF8] border border-[#DDD5C7] hover:border-[#181613] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2F]"
                  >
                    <MapPin className="w-4 h-4 text-[#1F3D2F]" strokeWidth={1.8} aria-hidden="true" />
                    <span>Chỉ đường Google Maps</span>
                  </a>
                </MagneticButton>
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
            </motion.div>
          </div>

          {/* Right Architectural Showcase Photo with Curtain Reveal & Scroll Parallax */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.2, scale: 1.03 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.78, delay: 0.08, ease: HERO_EASE }}
            className="lg:col-span-7 relative min-h-[320px] sm:min-h-[440px] lg:min-h-[550px] rounded-2xl overflow-hidden bg-[#EAE4D9] shadow-[0_28px_64px_-28px_rgba(24,22,19,0.3)] ring-1 ring-[#181613]/8"
          >
            <motion.div
              style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
              className="w-full h-full will-change-transform"
            >
              <ResilientImage
                src={CAFE_INFO.images.heroPavilion}
                alt="Không gian kiến trúc khung thép đen, gạch bông gió trắng và sân vườn xanh mát của 1% Coffee 24h tại Hưng Phú, Cần Thơ"
                loading="eager"
                className="w-full h-full lg:h-full object-cover object-[76%_50%]"
              />
            </motion.div>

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

        {/* Full-Width 4-Column Editorial Key Facts Ledger with Animated Counters */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#DDD5C7] divide-y sm:divide-y-0 sm:divide-x divide-[#DDD5C7]">
          {KEY_FACTS.map((fact, idx) => (
            <motion.div
              key={fact.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.28 + idx * 0.06, ease: HERO_EASE }}
              className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0"
            >
              <p className="font-mono text-[11px] text-[#B56B2D] tabular-nums">
                0{idx + 1}
              </p>
              <p className="mt-1.5 font-display text-[1.65rem] font-semibold tracking-tight text-[#181613] tabular-nums leading-tight">
                {renderAnimatedFactValue(idx, fact.value)}
              </p>
              <p className="mt-1.5 text-sm text-[#5C574F] leading-relaxed">{fact.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
