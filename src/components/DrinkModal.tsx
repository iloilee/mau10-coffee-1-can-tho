import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { DrinkSize, IceLevel, MenuItem, SugarLevel } from '../data/cafeData';
import { calculateItemUnitPrice, formatVND } from '../utils/cafeLogic';

interface DrinkModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirmAdd: (config: {
    item: MenuItem;
    size: DrinkSize;
    sugar?: SugarLevel;
    ice?: IceLevel;
    quantity: number;
    note: string;
  }) => void;
}

const SUGAR_OPTIONS: SugarLevel[] = ['100%', '70%', '50%', '0%'];
const ICE_OPTIONS: IceLevel[] = ['Bình thường', 'Ít đá', 'Đá riêng'];

export function DrinkModal({ item, onClose, onConfirmAdd }: DrinkModalProps) {
  const [size, setSize] = useState<DrinkSize>('M');
  const [sugar, setSugar] = useState<SugarLevel>('70%');
  const [ice, setIce] = useState<IceLevel>('Bình thường');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!item) return;
    setSize('M');
    setSugar('70%');
    setIce('Bình thường');
    setQuantity(1);
    setNote('');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  const unitPrice = item ? calculateItemUnitPrice(item, size) : 0;
  const lineTotal = unitPrice * quantity;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="drink-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#131412]/68"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drink-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="drink-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="w-full max-w-lg bg-[#FCFBF8] border border-[#DDD5C7] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#EAE4D9] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#5C574F]">
                  {item.categoryLabel} · {item.servingNote}
                </p>
                <h3
                  id="drink-modal-title"
                  className="mt-1 font-display text-2xl font-semibold text-[#181613]"
                >
                  {item.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng cửa sổ tùy chỉnh"
                className="p-2 text-[#5C574F] hover:text-[#181613] hover:bg-[#F5F2EB] rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              <p className="text-sm text-[#5C574F] leading-relaxed">{item.description}</p>

              {item.supportsCustomization && (
                <>
                  {/* Size Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-[#181613] mb-2">
                      Chọn cỡ ly
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['M', 'L'] as DrinkSize[]).map((option) => {
                        const selected = size === option;
                        const price = calculateItemUnitPrice(item, option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSize(option)}
                            className={`px-4 py-3 rounded-xl border text-left transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#1F3D2F] border-[#1F3D2F] text-[#FCFBF8]'
                                : 'bg-[#F5F2EB] border-[#DDD5C7] text-[#181613] hover:border-[#ABA294]'
                            }`}
                          >
                            <span className="block text-sm font-semibold">Cỡ {option}</span>
                            <span
                              className={`block font-mono text-xs tabular-nums mt-0.5 ${
                                selected ? 'text-[#FCFBF8]/85' : 'text-[#5C574F]'
                              }`}
                            >
                              {formatVND(price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sugar Level */}
                  <div>
                    <span className="block text-xs font-semibold text-[#181613] mb-2">
                      Mức đường
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {SUGAR_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSugar(option)}
                          className={`py-2.5 text-xs font-semibold font-mono tabular-nums rounded-lg border transition-colors cursor-pointer ${
                            sugar === option
                              ? 'bg-[#181613] border-[#181613] text-[#FCFBF8]'
                              : 'bg-[#F5F2EB] border-[#DDD5C7] text-[#181613] hover:border-[#ABA294]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ice Level */}
                  <div>
                    <span className="block text-xs font-semibold text-[#181613] mb-2">
                      Lượng đá
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {ICE_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setIce(option)}
                          className={`py-2.5 px-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                            ice === option
                              ? 'bg-[#181613] border-[#181613] text-[#FCFBF8]'
                              : 'bg-[#F5F2EB] border-[#DDD5C7] text-[#181613] hover:border-[#ABA294]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Special Note */}
              <div>
                <label
                  htmlFor="drink-note"
                  className="block text-xs font-semibold text-[#181613] mb-1.5"
                >
                  Ghi chú pha chế (tùy chọn)
                </label>
                <input
                  id="drink-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="VD: Thêm sữa đặc, ít kem muối..."
                  className="w-full h-11 px-3.5 text-sm bg-[#F5F2EB] border border-[#DDD5C7] rounded-lg text-[#181613] placeholder:text-[#8A8276] focus:outline-none focus:bg-white focus:border-[#1F3D2F]"
                />
              </div>
            </div>

            {/* Contiguous Modal Action Footer */}
            <div className="px-6 py-4 bg-[#F5F2EB] border-t border-[#DDD5C7] flex items-center justify-between gap-4">
              <div className="inline-flex items-center border border-[#DDD5C7] bg-[#FCFBF8] rounded-lg">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#181613] hover:bg-[#EAE4D9] rounded-l-lg cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Tăng số lượng"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#181613] hover:bg-[#EAE4D9] rounded-r-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onConfirmAdd({
                    item,
                    size,
                    sugar: item.supportsCustomization ? sugar : undefined,
                    ice: item.supportsCustomization ? ice : undefined,
                    quantity,
                    note: note.trim(),
                  });
                  onClose();
                }}
                className="flex-1 py-3 px-5 text-sm font-semibold text-[#FCFBF8] bg-[#1F3D2F] hover:bg-[#162D22] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Thêm vào đơn · <span className="font-mono tabular-nums">{formatVND(lineTotal)}</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
