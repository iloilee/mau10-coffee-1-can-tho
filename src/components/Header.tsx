import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { CAFE_INFO } from '../data/cafeData';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#thuc-don', label: 'Thực đơn' },
  { href: '#khong-gian', label: 'Không gian 24h' },
  { href: '#dat-ban', label: 'Đặt bàn & Sự kiện' },
  { href: '#lien-he', label: 'Liên hệ' },
] as const;

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartBumpKey, setCartBumpKey] = useState(0);
  const prevCountRef = useRef(cartCount);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (cartCount > prevCountRef.current) {
      setCartBumpKey((k) => k + 1);
    }
    prevCountRef.current = cartCount;
  }, [cartCount]);

  return (
    <header className="sticky top-0 z-40 bg-[#F5F2EB]/92 backdrop-blur-md border-b border-[#DDD5C7]/90">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-[22px] font-semibold tracking-tight text-[#181613] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F3D2F]"
        >
          {CAFE_INFO.brandName}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5C574F]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1.5 hover:text-[#181613] hover:underline underline-offset-[10px] decoration-[#1F3D2F] decoration-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F3D2F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            key={cartBumpKey}
            type="button"
            onClick={onOpenCart}
            initial={cartBumpKey > 0 ? { scale: 1.07 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 460, damping: 22 }}
            whileTap={{ scale: 0.96 }}
            aria-label={cartCount > 0 ? `Mở giỏ hàng (${cartCount} món)` : 'Mở giỏ hàng đặt món'}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg transition-colors duration-150 shadow-[0_6px_18px_-6px_rgba(31,61,47,0.55)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2F]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span className="tabular-nums">{cartCount > 0 ? `Giỏ hàng (${cartCount})` : 'Đặt món'}</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DDD5C7] bg-[#FCFBF8] text-[#181613] hover:bg-[#EAE4D9] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Slim Warm-Brass Scroll Progress Line (Compositor scaleX only) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#1F3D2F] via-[#B56B2D] to-[#DBA76B] pointer-events-none"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-panel"
            aria-label="Điều hướng di động"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#DDD5C7] bg-[#FCFBF8] px-5 py-4"
          >
            <div className="flex flex-col divide-y divide-[#EAE4D9]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 text-base font-medium text-[#181613] hover:text-[#1F3D2F] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
