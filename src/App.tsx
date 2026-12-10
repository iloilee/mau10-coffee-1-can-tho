import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EditorialMarquee } from './components/EditorialMarquee';
import { MenuSection } from './components/MenuSection';
import { NightPavilionSection } from './components/NightPavilionSection';
import { BookingLocationSection } from './components/BookingLocationSection';
import { Footer } from './components/Footer';
import { DrinkModal } from './components/DrinkModal';
import { OrderDrawer } from './components/OrderDrawer';
import type { DrinkSize, IceLevel, MenuItem, SugarLevel } from './data/cafeData';
import {
  buildCartItemKey,
  calculateItemUnitPrice,
  type BookingRecord,
  type CartItem,
  type OrderRecord,
} from './utils/cafeLogic';

const STORAGE_KEYS = {
  cart: 'onepercent_cart_v1',
  orders: 'onepercent_orders_v1',
  bookings: 'onepercent_bookings_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, []),
  );
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    readStorage<BookingRecord[]>(STORAGE_KEYS.bookings, []),
  );
  const [selectedDrink, setSelectedDrink] = useState<MenuItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const showFeedback = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addConfiguredItem = (config: {
    item: MenuItem;
    size: DrinkSize;
    sugar?: SugarLevel;
    ice?: IceLevel;
    quantity: number;
    note: string;
  }) => {
    const key = buildCartItemKey(
      config.item.id,
      config.size,
      config.sugar,
      config.ice,
      config.note,
    );
    const unitPrice = calculateItemUnitPrice(config.item, config.size);

    setCart((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + config.quantity } : entry,
        );
      }
      return [
        ...prev,
        {
          key,
          itemId: config.item.id,
          name: config.item.name,
          unitPrice,
          size: config.size,
          sugar: config.sugar,
          ice: config.ice,
          note: config.note || undefined,
          quantity: config.quantity,
          supportsCustomization: config.item.supportsCustomization,
        },
      ];
    });

    showFeedback(`Đã thêm ${config.quantity}x ${config.item.name} vào đơn hàng.`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    addConfiguredItem({
      item,
      size: 'M',
      sugar: item.supportsCustomization ? '70%' : undefined,
      ice: item.supportsCustomization ? 'Bình thường' : undefined,
      quantity: 1,
      note: '',
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  };

  const handlePlaceOrder = (record: OrderRecord) => {
    setOrders((prev) => [record, ...prev]);
    setCart([]);
    setToastMessage(null);
  };

  const handleOpenCart = () => {
    setToastMessage(null);
    setDrawerOpen(true);
  };

  const handleCreateBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (code: string) => {
    setBookings((prev) => prev.filter((item) => item.code !== code));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F2EB] text-[#181613] flex flex-col">
        <div
          role="note"
          aria-label="Thông báo website mẫu"
          className="bg-[#131412] text-[#D6D0C5] border-b border-[#2B2D28] px-4 py-2 text-center text-xs leading-snug"
        >
          <span className="font-medium text-[#DBA76B]">Thiết kế website mẫu</span>
          <span aria-hidden="true" className="mx-2 text-[#6B665D]">
            ·
          </span>
          <span>
            Đây là giao diện minh họa ý tưởng, không phải trang web chính thức của 1% Coffee.
          </span>
        </div>

        <Header cartCount={cartCount} onOpenCart={handleOpenCart} />

        <main className="flex-1">
          <HeroSection />
          <EditorialMarquee />
          <MenuSection onSelectDrink={setSelectedDrink} onQuickAdd={handleQuickAdd} />
          <NightPavilionSection />
          <BookingLocationSection
            bookings={bookings}
            onCreateBooking={handleCreateBooking}
            onCancelBooking={handleCancelBooking}
          />
        </main>

        <Footer />

        <DrinkModal
          item={selectedDrink}
          onClose={() => setSelectedDrink(null)}
          onConfirmAdd={addConfiguredItem}
        />

        <OrderDrawer
          open={drawerOpen}
          items={cart}
          orders={orders}
          onClose={() => setDrawerOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onPlaceOrder={handlePlaceOrder}
        />

        {/* Non-intrusive Animated Bottom Toast Feedback */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              key="cart-toast"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#131412] text-[#FCFBF8] px-4 py-3 rounded-xl shadow-xl border border-[#2B2D28] flex items-center gap-3 text-sm"
            >
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setDrawerOpen(true);
                }}
                className="text-xs font-semibold text-[#DBA76B] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Xem đơn
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
