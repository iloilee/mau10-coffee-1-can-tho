const MARQUEE_ITEMS = [
  '1% COFFEE 24h',
  'Mở cửa 24/24 suốt tuần',
  'Số 8 Lý Thái Tổ, KDC Hưng Phú, Cần Thơ',
  'Cà phê rang xay & Trà trái cây tươi',
  'Không gian sân vườn mở & Gia đình',
  'Địa điểm sự kiện & Lái thử xe Cần Thơ',
] as const;

export function EditorialMarquee() {
  return (
    <div
      aria-label="Điểm nổi bật tại 1% Coffee Cần Thơ"
      className="marquee-wrap bg-[#1F3D2F] text-[#F5F2EB] border-y border-[#162D22] overflow-hidden select-none"
    >
      <div className="animate-marquee py-3.5 items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex items-center shrink-0"
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dupIndex}-${item}`}
                className="inline-flex items-center gap-6 px-6 text-xs sm:text-[13px] font-medium tracking-[0.04em] whitespace-nowrap"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#DBA76B] font-mono">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
