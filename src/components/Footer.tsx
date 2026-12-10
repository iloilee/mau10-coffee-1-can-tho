import { ArrowUpRight } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export function Footer() {
  return (
    <footer className="mt-auto shrink-0 bg-[#131412] text-[#F5F2EB] border-t border-[#2B2D28] pt-12 pb-8">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#2B2D28]">
          <div className="md:col-span-5">
            <p className="font-display text-3xl sm:text-[2.1rem] font-semibold tracking-tight text-[#FCFBF8]">
              {CAFE_INFO.signageName}
            </p>
            <p className="mt-3 text-sm text-[#B9B4A9] leading-relaxed max-w-sm">
              {CAFE_INFO.googleMapsSummary}
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm text-[#B9B4A9]">
            <p className="font-semibold text-[#FCFBF8]">Địa chỉ &amp; Giờ mở cửa</p>
            <p>{CAFE_INFO.shortAddress}</p>
            <p className="font-mono text-xs tabular-nums text-[#DBA76B]">
              {CAFE_INFO.hoursDetail}
            </p>
            <p className="pt-1">
              Hotline:{' '}
              <a
                href={CAFE_INFO.phoneHref}
                className="font-mono tabular-nums text-[#FCFBF8] hover:text-[#DBA76B] underline-offset-4 hover:underline transition-colors"
              >
                {CAFE_INFO.phoneIntl}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-[#FCFBF8]">Điều hướng nhanh</p>
            <ul className="space-y-2 text-[#B9B4A9]">
              <li>
                <a href="#thuc-don" className="hover:text-[#FCFBF8] transition-colors">
                  Thực đơn 1% Coffee
                </a>
              </li>
              <li>
                <a href="#khong-gian" className="hover:text-[#FCFBF8] transition-colors">
                  Nhịp sống 24 giờ &amp; Sự kiện
                </a>
              </li>
              <li>
                <a href="#dat-ban" className="hover:text-[#FCFBF8] transition-colors">
                  Đặt bàn &amp; Hợp tác sự kiện
                </a>
              </li>
              <li>
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#DBA76B] hover:text-[#FCFBF8] transition-colors"
                >
                  <span>Xem vị trí trên Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-5 border-b border-[#2B2D28] text-xs text-[#C8C3B9] leading-relaxed">
          <p>
            <span className="font-semibold text-[#DBA76B]">Lưu ý:</span> Đây là thiết kế website
            mẫu, không phải trang web chính thức của 1% Coffee. Hình ảnh, thực đơn và mức giá hiển
            thị chỉ mang tính minh họa cho bản thiết kế.
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8D887E]">
          <p>© {new Date().getFullYear()} Thiết kế mẫu cho 1% Coffee Cần Thơ · Số 8 Lý Thái Tổ, Hưng Phú, Cái Răng.</p>
          <p className="font-mono tabular-nums">Plus Code: {CAFE_INFO.plusCode}</p>
        </div>
      </div>
    </footer>
  );
}
