import type {
  BookingType,
  DrinkSize,
  FulfillmentMode,
  IceLevel,
  MenuCategoryId,
  MenuItem,
  SortOption,
  SugarLevel,
} from '../data/cafeData';

export interface CartItem {
  key: string;
  itemId: string;
  name: string;
  unitPrice: number;
  size: DrinkSize;
  sugar?: SugarLevel;
  ice?: IceLevel;
  note?: string;
  quantity: number;
  supportsCustomization: boolean;
}

export interface OrderRecord {
  code: string;
  createdAt: string;
  customerName: string;
  phone: string;
  fulfillmentMode: FulfillmentMode;
  deliveryAddress?: string;
  note?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface BookingRecord {
  code: string;
  createdAt: string;
  type: BookingType;
  customerName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  zone: string;
  note?: string;
}

export interface MenuFilterParams {
  category: MenuCategoryId;
  query: string;
  sortBy: SortOption;
}

export interface OrderFormInput {
  customerName: string;
  phone: string;
  fulfillmentMode: FulfillmentMode;
  deliveryAddress: string;
}

export interface BookingFormInput {
  type: BookingType;
  customerName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  zone: string;
}

export const FREE_DELIVERY_THRESHOLD = 100000;
export const STANDARD_DELIVERY_FEE = 15000;

export function normalizeVietnamese(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function formatVND(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return `${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}đ`;
}

export function calculateItemUnitPrice(item: Pick<MenuItem, 'price' | 'sizeUpcharge' | 'supportsCustomization'>, size: DrinkSize): number {
  if (!item.supportsCustomization || size === 'M') {
    return item.price;
  }
  return item.price + item.sizeUpcharge;
}

export function buildCartItemKey(
  itemId: string,
  size: DrinkSize,
  sugar?: SugarLevel,
  ice?: IceLevel,
  note?: string,
): string {
  return [itemId, size, sugar ?? '', ice ?? '', (note ?? '').trim().toLowerCase()].join('|');
}

export function filterAndSortMenu(items: MenuItem[], params: MenuFilterParams): MenuItem[] {
  const normalizedQuery = normalizeVietnamese(params.query);

  const filtered = items.filter((item) => {
    if (params.category !== 'all' && item.category !== params.category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = normalizeVietnamese(
      `${item.name} ${item.categoryLabel} ${item.description} ${item.tastingNotes}`,
    );
    return searchable.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (params.sortBy === 'price_asc') {
    sorted.sort((a, b) => a.price - b.price || a.popularRank - b.popularRank);
  } else if (params.sortBy === 'price_desc') {
    sorted.sort((a, b) => b.price - a.price || a.popularRank - b.popularRank);
  } else {
    sorted.sort((a, b) => a.popularRank - b.popularRank);
  }

  return sorted;
}

export function calculateOrderTotals(
  items: Pick<CartItem, 'unitPrice' | 'quantity'>[],
  fulfillmentMode: FulfillmentMode,
): { itemCount: number; subtotal: number; deliveryFee: number; total: number } {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  if (itemCount === 0 || fulfillmentMode === 'pickup') {
    return { itemCount, subtotal, deliveryFee: 0, total: subtotal };
  }

  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  return {
    itemCount,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
  };
}

export function validateVietnamesePhone(phone: string): boolean {
  const digits = phone.replace(/[\s.-]/g, '');
  return /^(0\d{9}|\+84\d{9})$/.test(digits);
}

export function validateOrderForm(input: OrderFormInput): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.customerName.trim() || input.customerName.trim().length < 2) {
    errors.customerName = 'Vui lòng nhập họ tên người nhận (tối thiểu 2 ký tự).';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Vui lòng nhập số điện thoại liên hệ.';
  } else if (!validateVietnamesePhone(input.phone)) {
    errors.phone = 'Số điện thoại chưa đúng định dạng Việt Nam (VD: 0974 443 778).';
  }

  if (input.fulfillmentMode === 'delivery' && input.deliveryAddress.trim().length < 6) {
    errors.deliveryAddress = 'Vui lòng nhập địa chỉ giao hàng chi tiết tại Cần Thơ.';
  }

  return errors;
}

export function validateBookingForm(input: BookingFormInput): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.customerName.trim() || input.customerName.trim().length < 2) {
    errors.customerName = 'Vui lòng nhập họ tên hoặc tên đơn vị tổ chức.';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Vui lòng nhập số điện thoại để quán xác nhận.';
  } else if (!validateVietnamesePhone(input.phone)) {
    errors.phone = 'Số điện thoại chưa hợp lệ (VD: 0974 443 778).';
  }

  if (!input.date.trim()) {
    errors.date = 'Vui lòng chọn ngày dự kiến.';
  }

  if (!input.timeSlot.trim()) {
    errors.timeSlot = 'Vui lòng chọn khung giờ.';
  }

  const maxGuests = input.type === 'event' ? 200 : 40;
  if (!Number.isFinite(input.guests) || input.guests < 1 || input.guests > maxGuests) {
    errors.guests = `Số lượng khách cần từ 1 đến ${maxGuests} người.`;
  }

  return errors;
}

export function generateReferenceCode(prefix: '1P' | 'EV', seedMs: number = Date.now()): string {
  const suffix = String(seedMs % 10000).padStart(4, '0');
  return `${prefix}-${suffix}`;
}

export function clampComparisonPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(95, Math.max(5, Math.round(value)));
}

export function stepGalleryIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}
