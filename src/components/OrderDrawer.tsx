import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CAFE_INFO, type FulfillmentMode } from '../data/cafeData';
import {
  calculateOrderTotals,
  formatVND,
  FREE_DELIVERY_THRESHOLD,
  generateReferenceCode,
  validateOrderForm,
  type CartItem,
  type OrderRecord,
} from '../utils/cafeLogic';

interface OrderDrawerProps {
  open: boolean;
  items: CartItem[];
  orders: OrderRecord[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (record: OrderRecord) => void;
}

export function OrderDrawer({
  open,
  items,
  orders,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: OrderDrawerProps) {
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const totals = calculateOrderTotals(items, fulfillmentMode);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateOrderForm({
      customerName,
      phone,
      fulfillmentMode,
      deliveryAddress,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const record: OrderRecord = {
      code: generateReferenceCode('1P'),
      createdAt: new Date().toLocaleString('vi-VN'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      fulfillmentMode,
      deliveryAddress: fulfillmentMode === 'delivery' ? deliveryAddress.trim() : undefined,
      note: note.trim() || undefined,
      items: [...items],
      subtotal: totals.subtotal,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
    };

    onPlaceOrder(record);
    setConfirmedOrder(record);
    setCustomerName('');
    setPhone('');
    setDeliveryAddress('');
    setNote('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="order-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#131412]/62"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-drawer-title"
          onClick={onClose}
        >
          <motion.div
            key="order-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md bg-[#F5F2EB] h-full flex flex-col border-l border-[#DDD5C7] shadow-2xl will-change-transform"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="px-6 py-4 bg-[#FCFBF8] border-b border-[#DDD5C7] flex items-center justify-between gap-4">
              <div>
                <h2
                  id="order-drawer-title"
                  className="font-display text-xl font-semibold text-[#181613]"
                >
                  Đơn hàng tại 1% Coffee
                </h2>
                <p className="text-xs text-[#5C574F]">
                  Nhận nhanh 24/24 tại quầy hoặc giao quanh KDC Hưng Phú
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng giỏ hàng"
                className="p-2 text-[#5C574F] hover:text-[#181613] hover:bg-[#F5F2EB] rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Confirmed Receipt State */}
              <AnimatePresence>
                {confirmedOrder && (
                  <motion.div
                    key={confirmedOrder.code}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    role="status"
                    data-testid="order-receipt"
                    className="bg-[#FCFBF8] border border-[#C3D8CB] rounded-xl p-5 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#1F3D2F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-base font-semibold text-[#181613]">
                          Đơn <span className="font-mono">{confirmedOrder.code}</span> đã xác nhận
                        </p>
                        <p className="mt-1 text-xs text-[#5C574F] leading-relaxed">
                          Quầy pha chế 1% Coffee 24h đang chuẩn bị món cho{' '}
                          {confirmedOrder.customerName} ({confirmedOrder.phone}).
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#EAE4D9] space-y-1.5 text-xs text-[#5C574F]">
                      {confirmedOrder.items.map((item) => (
                        <div key={item.key} className="flex items-center justify-between gap-2">
                          <span className="truncate">
                            {item.quantity}x {item.name}
                            {item.supportsCustomization ? ` (${item.size})` : ''}
                          </span>
                          <span className="font-mono tabular-nums text-[#181613]">
                            {formatVND(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-[#EAE4D9] flex items-center justify-between font-semibold text-sm text-[#181613]">
                        <span>Tổng thanh toán (COD / Tại quầy)</span>
                        <span className="font-mono tabular-nums">
                          {formatVND(confirmedOrder.total)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setConfirmedOrder(null)}
                      className="text-xs font-semibold text-[#1F3D2F] hover:underline cursor-pointer"
                    >
                      Tạo đơn mới
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Empty Cart State */}
              {items.length === 0 ? (
                <div className="bg-[#FCFBF8] border border-[#DDD5C7] rounded-2xl p-8 text-center">
                  <ShoppingBag
                    className="w-8 h-8 text-[#8A8276] mx-auto"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-display text-lg font-semibold text-[#181613]">
                    Giỏ hàng của bạn đang trống
                  </p>
                  <p className="mt-1 text-xs text-[#5C574F] leading-relaxed">
                    Chọn cà phê, trà trái cây hoặc bánh ngọt từ thực đơn để đặt trước không cần chờ
                    đợi.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-4 px-4 py-2 text-xs font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg transition-colors cursor-pointer"
                  >
                    Xem thực đơn
                  </button>
                </div>
              ) : (
                <>
                  {/* Itemized Cart List */}
                  <div className="space-y-3" data-testid="cart-items-list">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.div
                          key={item.key}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 18 }}
                          transition={{ duration: 0.18 }}
                          className="bg-[#FCFBF8] border border-[#DDD5C7] rounded-xl p-4 flex flex-col gap-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#181613]">{item.name}</p>
                              {item.supportsCustomization && (
                                <p className="mt-0.5 text-xs text-[#5C574F]">
                                  Cỡ {item.size} · Đường {item.sugar} · {item.ice}
                                </p>
                              )}
                              {item.note && (
                                <p className="mt-0.5 text-xs text-[#7D756A]">
                                  Ghi chú: {item.note}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Xóa ${item.name} khỏi giỏ`}
                              className="p-1.5 text-[#5C574F] hover:text-[#A63A2B] rounded-md cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#EAE4D9]">
                            <div className="inline-flex items-center border border-[#DDD5C7] rounded-lg bg-[#F5F2EB]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label={`Giảm số lượng ${item.name}`}
                                className="w-8 h-8 inline-flex items-center justify-center text-[#181613] hover:bg-[#EAE4D9] rounded-l-lg cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label={`Tăng số lượng ${item.name}`}
                                className="w-8 h-8 inline-flex items-center justify-center text-[#181613] hover:bg-[#EAE4D9] rounded-r-lg cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-semibold text-[#181613] tabular-nums">
                              {formatVND(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Checkout Form */}
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="bg-[#FCFBF8] border border-[#DDD5C7] rounded-2xl p-5 space-y-4"
                  >
                    <div>
                      <span className="block text-xs font-semibold text-[#181613] mb-2">
                        Hình thức nhận món
                      </span>
                      <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EAE4D9] rounded-lg">
                        <button
                          type="button"
                          onClick={() => setFulfillmentMode('pickup')}
                          className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            fulfillmentMode === 'pickup'
                              ? 'bg-[#FCFBF8] text-[#181613] shadow-xs'
                              : 'text-[#5C574F] hover:text-[#181613]'
                          }`}
                        >
                          Nhận tại quán (24h)
                        </button>
                        <button
                          type="button"
                          onClick={() => setFulfillmentMode('delivery')}
                          className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            fulfillmentMode === 'delivery'
                              ? 'bg-[#FCFBF8] text-[#181613] shadow-xs'
                              : 'text-[#5C574F] hover:text-[#181613]'
                          }`}
                        >
                          Giao quanh Hưng Phú
                        </button>
                      </div>
                      {fulfillmentMode === 'delivery' && (
                        <p className="mt-1.5 text-[11px] text-[#5C574F]">
                          Miễn phí giao hàng cho đơn từ{' '}
                          <span className="font-mono tabular-nums font-medium text-[#1F3D2F]">
                            {formatVND(FREE_DELIVERY_THRESHOLD)}
                          </span>{' '}
                          (phí tiêu chuẩn 15.000đ).
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="order-name"
                        className="block text-xs font-semibold text-[#181613] mb-1"
                      >
                        Họ tên người nhận *
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="VD: Trần Thanh Trúc"
                        aria-invalid={Boolean(errors.customerName)}
                        className="w-full h-10 px-3 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] focus:outline-none focus:bg-white focus:border-[#1F3D2F]"
                      />
                      {errors.customerName && (
                        <p role="alert" className="mt-1 text-xs text-[#A63A2B]">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-xs font-semibold text-[#181613] mb-1"
                      >
                        Số điện thoại *
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="VD: 0974 443 778"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] placeholder:font-sans focus:outline-none focus:bg-white focus:border-[#1F3D2F]"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-[#A63A2B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {fulfillmentMode === 'delivery' && (
                      <div>
                        <label
                          htmlFor="order-address"
                          className="block text-xs font-semibold text-[#181613] mb-1"
                        >
                          Địa chỉ giao tại Cần Thơ *
                        </label>
                        <input
                          id="order-address"
                          type="text"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="VD: Đường B12, KDC Hưng Phú, Cái Răng"
                          aria-invalid={Boolean(errors.deliveryAddress)}
                          className="w-full h-10 px-3 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] focus:outline-none focus:bg-white focus:border-[#1F3D2F]"
                        />
                        {errors.deliveryAddress && (
                          <p role="alert" className="mt-1 text-xs text-[#A63A2B]">
                            {errors.deliveryAddress}
                          </p>
                        )}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="order-note"
                        className="block text-xs font-semibold text-[#181613] mb-1"
                      >
                        Ghi chú đơn hàng
                      </label>
                      <input
                        id="order-note"
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="VD: Lấy lúc 8h30, đựng riêng đá..."
                        className="w-full h-10 px-3 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] focus:outline-none focus:bg-white focus:border-[#1F3D2F]"
                      />
                    </div>

                    {/* Totals Breakdown */}
                    <div className="pt-3 border-t border-[#EAE4D9] space-y-1.5 text-sm">
                      <div className="flex items-center justify-between text-[#5C574F]">
                        <span>Tạm tính ({totals.itemCount} món)</span>
                        <span className="font-mono tabular-nums">{formatVND(totals.subtotal)}</span>
                      </div>
                      <div className="flex items-center justify-between text-[#5C574F]">
                        <span>Phí giao hàng</span>
                        <span className="font-mono tabular-nums">
                          {totals.deliveryFee === 0 ? 'Miễn phí' : formatVND(totals.deliveryFee)}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-[#EAE4D9] flex items-center justify-between font-bold text-[#181613]">
                        <span>Tổng cộng</span>
                        <span className="font-mono text-base tabular-nums" data-testid="cart-total">
                          {formatVND(totals.total)}
                        </span>
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 px-5 text-sm font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg transition-colors cursor-pointer"
                    >
                      Xác nhận đặt món · {formatVND(totals.total)}
                    </motion.button>
                  </form>
                </>
              )}

              {/* Recent Persisted Orders */}
              {orders.length > 0 && (
                <div className="space-y-2.5" data-testid="recent-orders">
                  <h3 className="text-xs font-semibold text-[#5C574F]">
                    Đơn đã đặt gần đây ({orders.length})
                  </h3>
                  {orders.slice(0, 3).map((order) => (
                    <div
                      key={order.code}
                      className="bg-[#FCFBF8] border border-[#DDD5C7] rounded-xl p-3.5 text-xs flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-mono font-semibold text-[#1F3D2F]">{order.code}</p>
                        <p className="mt-0.5 text-[#181613] truncate">
                          {order.customerName} · {order.items.reduce((s, i) => s + i.quantity, 0)}{' '}
                          món
                        </p>
                      </div>
                      <span className="font-mono font-semibold text-[#181613] tabular-nums shrink-0">
                        {formatVND(order.total)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quiet Contact Footer */}
            <div className="px-6 py-3 bg-[#FCFBF8] border-t border-[#DDD5C7] text-[11px] text-[#5C574F] flex items-center justify-between">
              <span>Thanh toán khi nhận hàng (COD) hoặc tại quầy</span>
              <a
                href={CAFE_INFO.phoneHref}
                className="font-mono font-medium text-[#1F3D2F] tabular-nums"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
