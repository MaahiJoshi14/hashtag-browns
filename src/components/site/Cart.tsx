import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "./cart-store";

export function Cart() {
  const { items, open, setOpen, inc, dec, remove, total, clear } = useCart();
  const subtotal = total();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-bean/60 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[440px] bg-cream text-bean z-[70] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-bean/10">
              <div>
                <div className="text-[10px] tracking-[0.4em] uppercase text-bean/50">Your order</div>
                <h3 className="font-display text-2xl mt-1">The Hashtag Bag</h3>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-bean/5 flex items-center justify-center text-xl"
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="text-6xl mb-4">☕</div>
                  <p className="font-display text-xl">Your bag is empty</p>
                  <p className="text-sm text-bean/60 mt-2">Add something delicious from the menu.</p>
                  <button
                    onClick={() => setOpen(false)}
                    className="mt-6 rounded-full bg-bean text-cream px-6 py-3 text-sm hover:bg-burnt transition-colors"
                  >
                    Browse menu
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map((it) => (
                      <motion.li
                        key={it.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex items-center gap-4 py-3 border-b border-bean/10"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{it.name}</p>
                          <p className="text-sm text-bean/60">₹{it.price} each</p>
                        </div>
                        <div className="flex items-center gap-2 bg-bean/5 rounded-full p-1">
                          <button
                            onClick={() => dec(it.id)}
                            className="w-7 h-7 rounded-full hover:bg-bean hover:text-cream transition-colors text-sm"
                          >−</button>
                          <span className="w-6 text-center tabular-nums text-sm font-medium">{it.qty}</span>
                          <button
                            onClick={() => inc(it.id)}
                            className="w-7 h-7 rounded-full hover:bg-bean hover:text-cream transition-colors text-sm"
                          >+</button>
                        </div>
                        <span className="font-display tabular-nums w-16 text-right">
                          ₹{it.qty * it.price}
                        </span>
                        <button
                          onClick={() => remove(it.id)}
                          className="text-bean/40 hover:text-burnt text-xs"
                          aria-label="Remove"
                        >✕</button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-bean/10 p-6 bg-cream">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm text-bean/60">Subtotal</span>
                  <span className="font-display text-2xl tabular-nums">₹{subtotal}</span>
                </div>
                <p className="text-xs text-bean/50 mb-5">+ GST as applicable. Pay at counter or via WhatsApp.</p>
                <div className="flex gap-3">
                  <button
                    onClick={clear}
                    className="px-4 py-3 rounded-full text-sm border border-bean/20 hover:bg-bean/5 transition-colors"
                  >
                    Clear
                  </button>
                  <button
                    className="flex-1 rounded-full bg-bean text-cream px-6 py-3 text-sm hover:bg-burnt transition-colors inline-flex items-center justify-center gap-2"
                  >
                    Checkout via WhatsApp <span>→</span>
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
