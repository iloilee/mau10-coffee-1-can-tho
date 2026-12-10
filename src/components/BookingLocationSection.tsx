import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone, Trash2 } from 'lucide-react';
import { CAFE_INFO, type BookingType } from '../data/cafeData';
import {
  generateReferenceCode,
  validateBookingForm,
  type BookingRecord,
} from '../utils/cafeLogic';
import { ScrollReveal } from './ScrollReveal';

interface BookingLocationSectionProps {
  bookings: BookingRecord[];
  onCreateBooking: (record: BookingRecord) => void;
  onCancelBooking: (code: string) => void;
}

const BOOKING_TYPES: { id: BookingType; label: string; hint: string }[] = [
  { id: 'table', label: 'Đặt bàn & Làm việc', hint: 'Nhóm bạn, họp nhóm, làm việc 24h' },
  { id: 'family', label: 'Gia đình cuối tuần', hint: 'Khu sân vườn thoáng & Giggle Farm' },
  { id: 'event', label: 'Sự kiện & Lái thử xe', hint: 'Offline CLB, trưng bày xe, hội chợ' },
];

const ZONES = [
  'Khu mái thép gạch bông gió (thoáng mát)',
  'Sân vườn cây xanh & Góc gia đình',
  'Khu bàn dài làm việc & Ổ cắm 24h',
  'Mặt tiền sân lớn tổ chức Sự kiện / Lái thử xe',
];

const TIME_SLOTS = [
  '07:00 – 10:00 (Sáng)',
  '10:00 – 14:00 (Trưa)',
  '14:00 – 18:00 (Chiều)',
  '18:00 – 22:00 (Tối)',
  '22:00 – 06:00 (Đêm 24h)',
];

function getDefaultDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingLocationSection({
  bookings,
  onCreateBooking,
  onCancelBooking,
}: BookingLocationSectionProps) {
  const [type, setType] = useState<BookingType>('table');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getDefaultDate);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[3]);
  const [guests, setGuests] = useState(4);
  const [zone, setZone] = useState(ZONES[0]);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestCode, setLatestCode] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);

  const handleCopy = async (text: string, field: 'address' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback gracefully when clipboard permissions are restricted
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  };

  const handleTypeChange = (nextType: BookingType) => {
    setType(nextType);
    if (nextType === 'event') {
      setZone(ZONES[3]);
      if (guests < 20) setGuests(30);
    } else if (nextType === 'family') {
      setZone(ZONES[1]);
      if (guests > 20) setGuests(6);
    } else {
      setZone(ZONES[0]);
      if (guests > 20) setGuests(4);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateBookingForm({
      type,
      customerName,
      phone,
      date,
      timeSlot,
      guests,
      zone,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLatestCode(null);
      return;
    }

    setErrors({});
    const code = generateReferenceCode('EV');
    const record: BookingRecord = {
      code,
      createdAt: new Date().toLocaleString('vi-VN'),
      type,
      customerName: customerName.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      guests,
      zone,
      note: note.trim() || undefined,
    };

    onCreateBooking(record);
    setLatestCode(code);
    setCustomerName('');
    setPhone('');
    setNote('');
  };

  return (
    <section id="dat-ban" className="pt-16 pb-12 lg:pt-20 lg:pb-16 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Table & Event Booking Form */}
          <ScrollReveal className="lg:col-span-6 flex flex-col">
            <p className="text-xs font-medium text-[#1F3D2F]">
              Đặt bàn nhóm · Gia đình · Sự kiện &amp; Lái thử xe Cần Thơ
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,3.1vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#181613] text-balance">
              Giữ chỗ trước tại{' '}
              <em className="italic font-normal text-[#1F3D2F]">1% Coffee Hưng Phú.</em>
            </h2>
            <p className="mt-3.5 text-sm sm:text-[15px] text-[#5C574F] leading-relaxed">
              Đặt bàn cho nhóm làm việc đêm, gia đình cuối tuần hoặc đăng ký mặt bằng sân lớn tổ
              chức sự kiện, lái thử xe và giao lưu CLB qua hotline{' '}
              <span className="font-mono tabular-nums font-medium text-[#181613]">
                {CAFE_INFO.phoneDisplay}
              </span>
              .
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-8 flex-1 flex flex-col justify-between bg-[#FCFBF8] border border-[#DDD5C7] rounded-2xl p-6 sm:p-8 shadow-[0_18px_46px_-28px_rgba(24,22,19,0.14)] space-y-5"
            >
              {/* Booking Type Segmented Selector */}
              <div>
                <span className="block text-xs font-semibold text-[#181613] mb-2.5">
                  Mục đích đặt chỗ
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {BOOKING_TYPES.map((option) => {
                    const active = type === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleTypeChange(option.id)}
                        className={`text-left p-3.5 rounded-xl border transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#1F3D2F] border-[#1F3D2F] text-[#FCFBF8] shadow-[0_10px_24px_-14px_rgba(31,61,47,0.7)]'
                            : 'bg-[#F5F2EB] border-[#DDD5C7] text-[#181613] hover:border-[#ABA294]'
                        }`}
                      >
                        <span className="block text-xs font-semibold">{option.label}</span>
                        <span
                          className={`mt-1 block text-[11px] leading-snug ${
                            active ? 'text-[#FCFBF8]/80' : 'text-[#5C574F]'
                          }`}
                        >
                          {option.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-[#181613] mb-1.5"
                  >
                    Họ tên / Đơn vị *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="VD: Nguyễn Minh Khang"
                    aria-invalid={Boolean(errors.customerName)}
                    className="w-full h-11 px-3.5 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] placeholder:text-[#8A8276] focus:outline-none focus:bg-white focus:border-[#1F3D2F] transition-colors"
                  />
                  {errors.customerName && (
                    <p role="alert" className="mt-1.5 text-xs text-[#A63A2B]">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-[#181613] mb-1.5"
                  >
                    Số điện thoại *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="VD: 0974 443 778"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] placeholder:font-sans placeholder:text-[#8A8276] focus:outline-none focus:bg-white focus:border-[#1F3D2F] transition-colors"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-[#A63A2B]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4">
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold text-[#181613] mb-1.5"
                  >
                    Ngày dự kiến *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    className="w-full h-11 px-3 text-sm font-mono tabular-nums bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] focus:outline-none focus:bg-white focus:border-[#1F3D2F] transition-colors"
                  />
                  {errors.date && (
                    <p role="alert" className="mt-1.5 text-xs text-[#A63A2B]">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor="booking-time"
                    className="block text-xs font-semibold text-[#181613] mb-1.5"
                  >
                    Khung giờ *
                  </label>
                  <select
                    id="booking-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] focus:outline-none focus:bg-white focus:border-[#1F3D2F] transition-colors"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="booking-guests"
                    className="block text-xs font-semibold text-[#181613] mb-1.5"
                  >
                    Số khách *
                  </label>
                  <input
                    id="booking-guests"
                    type="number"
                    min={1}
                    max={type === 'event' ? 200 : 40}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    aria-invalid={Boolean(errors.guests)}
                    className="w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] focus:outline-none focus:bg-white focus:border-[#1F3D2F] transition-colors"
                  />
                  {errors.guests && (
                    <p role="alert" className="mt-1.5 text-xs text-[#A63A2B]">
                      {errors.guests}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-zone"
                  className="block text-xs font-semibold text-[#181613] mb-1.5"
                >
                  Khu vực mong muốn
                </label>
                <select
                  id="booking-zone"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full h-11 px-3.5 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] focus:outline-none focus:bg-white focus:border-[#1F3D2F] transition-colors"
                >
                  {ZONES.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-note"
                  className="block text-xs font-semibold text-[#181613] mb-1.5"
                >
                  Yêu cầu thêm (tùy chọn)
                </label>
                <textarea
                  id="booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="VD: Cần bàn gần ổ cắm, chỗ đậu xe đoàn 5 chiếc, chuẩn bị nước đón khách..."
                  className="w-full p-3.5 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] placeholder:text-[#8A8276] focus:outline-none focus:bg-white focus:border-[#1F3D2F] resize-none transition-colors"
                />
              </div>

              {latestCode && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[#EAF2ED] border border-[#C3D8CB] text-sm text-[#162D22]"
                >
                  <p className="font-semibold">
                    Đã ghi nhận yêu cầu đặt chỗ mã <span className="font-mono">{latestCode}</span>.
                  </p>
                  <p className="mt-1 text-xs text-[#1F3D2F]">
                    Nhân viên 1% Coffee sẽ liên hệ xác nhận trong ít phút hoặc bạn có thể gọi trực
                    tiếp {CAFE_INFO.phoneDisplay}.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg shadow-[0_10px_24px_-12px_rgba(31,61,47,0.65)] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3D2F]"
              >
                Gửi yêu cầu giữ chỗ
              </button>
            </form>

            {/* Persisted User Bookings */}
            {bookings.length > 0 && (
              <div className="mt-6 space-y-3" data-testid="booking-history">
                <h3 className="text-xs font-semibold text-[#5C574F]">
                  Lịch đặt chỗ gần đây của bạn ({bookings.length})
                </h3>
                {bookings.map((booking) => (
                  <div
                    key={booking.code}
                    className="bg-[#FCFBF8] border border-[#DDD5C7] rounded-xl p-4 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[#5C574F] flex flex-wrap items-center gap-x-2">
                        <span className="font-mono font-semibold text-[#1F3D2F]">
                          {booking.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{booking.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{booking.timeSlot}</span>
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#181613]">
                        {booking.customerName} — {booking.guests} khách
                      </p>
                      <p className="mt-0.5 text-xs text-[#5C574F]">{booking.zone}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onCancelBooking(booking.code)}
                      aria-label={`Hủy đặt chỗ mã ${booking.code}`}
                      className="p-2 text-[#5C574F] hover:text-[#A63A2B] hover:bg-[#F5F2EB] rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </ScrollReveal>

          {/* Right Column: Verified Location, Contact & Refined Hưng Phú Architectural Map */}
          <ScrollReveal delay={0.1} className="lg:col-span-6 flex flex-col">
            <div id="lien-he" className="scroll-mt-24 flex-1 flex flex-col">
            <p className="text-xs font-medium text-[#1F3D2F]">
              Vị trí thực tế &amp; Thông tin liên hệ
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.9rem,3.1vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#181613] text-balance">
              Ghé 1% Coffee tại góc{' '}
              <em className="italic font-normal text-[#1F3D2F]">Lý Thái Tổ – Hoàng Văn Thái.</em>
            </h2>
            <p className="mt-3.5 text-sm sm:text-[15px] text-[#5C574F] leading-relaxed">
              Mặt tiền rộng ngay khu dân cư đô thị mới Hưng Phú, cách GO! Cần Thơ và Lotte Cinema
              chỉ 2 phút di chuyển, thuận tiện đậu ô tô và xe máy 24/24.
            </p>

            {/* Architectural Vector Neighbourhood Map of KDC Hưng Phú, Cần Thơ */}
            <div className="mt-8 flex-1 flex flex-col justify-between bg-[#FCFBF8] border border-[#DDD5C7] rounded-2xl overflow-hidden shadow-[0_18px_46px_-28px_rgba(24,22,19,0.14)]">
              <div className="relative bg-[#EAE4D9] p-5 sm:p-6">
                <svg
                  viewBox="0 0 640 340"
                  role="img"
                  aria-label="Sơ đồ vị trí 1% Coffee tại số 8 đường Lý Thái Tổ, giao đường Hoàng Văn Thái, KDC Hưng Phú, Cần Thơ"
                  className="w-full h-auto rounded-xl bg-[#F5F2EB] border border-[#DDD5C7]"
                >
                  {/* Subtle block parcels */}
                  <rect x="28" y="28" width="175" height="92" rx="6" fill="#EAE4D9" />
                  <rect x="245" y="28" width="215" height="92" rx="6" fill="#EAE4D9" />
                  <rect x="498" y="28" width="114" height="92" rx="6" fill="#EAE4D9" />
                  <rect x="28" y="182" width="225" height="122" rx="6" fill="#EAE4D9" />
                  <rect x="330" y="182" width="150" height="122" rx="6" fill="#DDE7E0" />
                  <rect x="515" y="182" width="97" height="122" rx="6" fill="#EAE4D9" />

                  {/* Main Road: Đường Lý Thái Tổ */}
                  <path
                    d="M 0 165 L 640 112"
                    stroke="#FCFBF8"
                    strokeWidth="26"
                    fill="none"
                  />
                  <path
                    d="M 0 165 L 640 112"
                    stroke="#D2C9BA"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    fill="none"
                  />

                  {/* Cross Road: Đường Hoàng Văn Thái */}
                  <path
                    d="M 278 0 L 352 340"
                    stroke="#FCFBF8"
                    strokeWidth="22"
                    fill="none"
                  />
                  <path
                    d="M 278 0 L 352 340"
                    stroke="#D2C9BA"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    fill="none"
                  />

                  {/* Secondary Road: Đường Trần Văn Trà */}
                  <path
                    d="M 0 320 L 640 264"
                    stroke="#FCFBF8"
                    strokeWidth="14"
                    fill="none"
                  />

                  {/* Street Names */}
                  <text
                    x="110"
                    y="159"
                    fill="#5C574F"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                    transform="rotate(-4.7 110 159)"
                  >
                    Đ. Lý Thái Tổ
                  </text>
                  <text
                    x="442"
                    y="133"
                    fill="#5C574F"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                    transform="rotate(-4.7 442 133)"
                  >
                    Hướng Cầu Quang Trung →
                  </text>
                  <text
                    x="323"
                    y="245"
                    fill="#5C574F"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                    transform="rotate(77.5 323 245)"
                  >
                    Đ. Hoàng Văn Thái
                  </text>

                  {/* Landmarks */}
                  <text
                    x="62"
                    y="246"
                    fill="#5C574F"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                  >
                    GO! Cần Thơ &amp; Lotte Cinema
                  </text>
                  <text
                    x="62"
                    y="264"
                    fill="#8A8276"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Cách quán ~2 phút đi xe
                  </text>

                  <text
                    x="355"
                    y="214"
                    fill="#1F3D2F"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight="600"
                  >
                    KDC Hưng Phú 1
                  </text>
                  <text
                    x="355"
                    y="230"
                    fill="#5C574F"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Bãi đậu xe rộng
                  </text>

                  {/* Connector & 1% Coffee Primary Marker at intersection corner */}
                  <line
                    x1="312"
                    y1="140"
                    x2="348"
                    y2="88"
                    stroke="#1F3D2F"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle cx="312" cy="140" r="24" fill="#1F3D2F" fillOpacity="0.14" />
                  <circle cx="312" cy="140" r="10" fill="#1F3D2F" stroke="#FCFBF8" strokeWidth="3" />

                  <g transform="translate(344, 42)">
                    <rect
                      x="0"
                      y="0"
                      width="180"
                      height="48"
                      rx="8"
                      fill="#131412"
                    />
                    <text
                      x="14"
                      y="21"
                      fill="#FCFBF8"
                      fontSize="13"
                      fontFamily="Fraunces, Georgia, serif"
                      fontWeight="600"
                    >
                      1% COFFEE 24h
                    </text>
                    <text
                      x="14"
                      y="37"
                      fill="#DBA76B"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      8 Đ. Lý Thái Tổ · 24/24
                    </text>
                  </g>
                </svg>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C574F]">
                  <span className="font-mono tabular-nums">
                    Plus Code: {CAFE_INFO.plusCode}
                  </span>
                  <span className="font-mono tabular-nums">
                    {CAFE_INFO.coordinates.display}
                  </span>
                </div>
              </div>

              {/* Structured Verified Contact Information */}
              <div className="p-6 sm:p-8 divide-y divide-[#EAE4D9]">
                <div className="pb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#5C574F]">Địa chỉ chính xác</p>
                    <p className="mt-1 text-sm sm:text-[15px] font-semibold text-[#181613] leading-relaxed">
                      {CAFE_INFO.fullAddress}
                    </p>
                    <p className="mt-1 text-xs text-[#5C574F]">{CAFE_INFO.intersectionNote}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(CAFE_INFO.fullAddress, 'address')}
                    aria-label="Sao chép địa chỉ 1% Coffee"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#181613] bg-[#F5F2EB] hover:bg-[#EAE4D9] border border-[#DDD5C7] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1F3D2F]" aria-hidden="true" />
                        <span>Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sao chép</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="py-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <p className="text-xs font-medium text-[#5C574F]">Giờ mở cửa</p>
                    <p className="mt-1 text-sm font-semibold text-[#1F3D2F]">
                      {CAFE_INFO.hoursShort}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C574F]">{CAFE_INFO.hoursDetail}</p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#5C574F]">Hotline &amp; Zalo đặt sự kiện</p>
                    <div className="mt-1 flex items-center gap-2">
                      <a
                        href={CAFE_INFO.phoneHref}
                        className="font-mono text-sm font-semibold text-[#181613] hover:text-[#1F3D2F] tabular-nums"
                      >
                        {CAFE_INFO.phoneIntl}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(CAFE_INFO.phoneDisplay, 'phone')}
                        aria-label="Sao chép số điện thoại"
                        className="text-xs font-medium text-[#5C574F] hover:text-[#181613] underline underline-offset-2 cursor-pointer"
                      >
                        {copiedField === 'phone' ? 'Đã chép' : 'Chép số'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Mở Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={CAFE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#181613] bg-[#F5F2EB] hover:bg-[#EAE4D9] border border-[#DDD5C7] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#1F3D2F]" aria-hidden="true" />
                    <span>Gọi {CAFE_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
