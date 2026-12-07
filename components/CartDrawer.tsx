'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppOrderUrl,
  DELIVERY_OPTIONS,
  formatNaira,
  generateOrderReference,
  getCartCount,
  getCartSubtotal,
  validateOrderInput,
  type CartItem,
  type DeliveryOption,
  type StoreConfig,
} from '@/lib/store';
import type { StoreProduct } from './ProductCatalog';
import LuxuryImage from './LuxuryImage';

interface CartDrawerProps {
  isOpen: boolean;
  cart: readonly CartItem[];
  products: readonly StoreProduct[];
  config: StoreConfig;
  onClose: () => void;
  onUpdateQty: (itemKey: string, delta: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onClearCart: () => void;
}

interface PreparedOrder {
  orderRef: string;
  whatsappUrl: string;
  customerName: string;
  deliveryMethod: DeliveryOption;
  subtotal: number;
  items: CartItem[];
}

export default function CartDrawer({
  isOpen,
  cart,
  products,
  config,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryOption>(
    DELIVERY_OPTIONS[0]
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [preparedOrder, setPreparedOrder] = useState<PreparedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const itemCount = getCartCount(cart);
  const subtotal = getCartSubtotal(cart);

  const handlePrepareOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateOrderInput(customerName, customerPhone);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const orderRef = generateOrderReference();
    const whatsappUrl = buildWhatsAppOrderUrl({
      whatsappNumber: config.whatsappNumber,
      brandName: config.brandName,
      policy: config.policy,
      cart,
      deliveryMethod,
      customerName,
      customerPhone,
      deliveryNote,
      orderRef,
    });

    setPreparedOrder({
      orderRef,
      whatsappUrl,
      customerName: customerName.trim(),
      deliveryMethod,
      subtotal,
      items: [...cart],
    });
  };

  const handleResetOrderView = () => {
    setPreparedOrder(null);
  };

  const handleCompleteAndClear = () => {
    setPreparedOrder(null);
    setCustomerName('');
    setCustomerPhone('');
    setDeliveryNote('');
    onClearCart();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-full w-full max-w-md flex-col border-l border-[rgba(201,162,39,0.2)] bg-black/70 backdrop-blur-2xl"
      >
        {/* Frosted Drawer Header */}
        <div className="flex items-center justify-between border-b border-[rgba(201,162,39,0.18)] px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#F5F3EF]">
              Shopping Bag
            </h2>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#9A958E] tabular-nums">
              {itemCount} {itemCount === 1 ? 'Piece' : 'Pieces'} Selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[rgba(201,162,39,0.25)] bg-white/[0.04] text-[#F5F3EF] transition-colors hover:border-[#C9A227] hover:text-[#C9A227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {preparedOrder ? (
            <div
              data-testid="order-confirmation"
              className="space-y-6 rounded-2xl border border-[rgba(201,162,39,0.35)] bg-black/60 p-6 backdrop-blur-xl"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A227]"
                  strokeWidth={1.75}
                />
                <div className="space-y-1">
                  <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9A227]">
                    Concierge Slip Ready
                  </p>
                  <h3 className="font-serif text-2xl text-[#F5F3EF]">
                    Order {preparedOrder.orderRef}
                  </h3>
                  <p className="text-xs text-[#9A958E]">
                    Prepared for {preparedOrder.customerName}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 border-y border-white/[0.12] py-4 text-xs">
                {preparedOrder.items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-baseline justify-between gap-3"
                  >
                    <span className="text-[#F5F3EF]">
                      {item.name} ({item.variant}) × {item.quantity}
                    </span>
                    <span className="shrink-0 tabular-nums text-[#9A958E]">
                      {formatNaira(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex items-baseline justify-between pt-2 text-sm font-medium text-[#F5F3EF]">
                  <span>Total</span>
                  <span className="tabular-nums text-[#C9A227]">
                    {formatNaira(preparedOrder.subtotal)}
                  </span>
                </div>
                <p className="pt-1 text-[11px] text-[#9A958E]">
                  Dispatch: {preparedOrder.deliveryMethod}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={preparedOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="whatsapp-order-link"
                  className="group relative inline-flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#C9A227] px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#0A0A0A] transition-colors hover:bg-[#DAB53F]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative">Send Order on WhatsApp</span>
                  <ArrowUpRight className="relative h-4 w-4" strokeWidth={1.75} />
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleResetOrderView}
                    className="min-h-[40px] rounded-full border border-[rgba(201,162,39,0.22)] px-3 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#9A958E] transition-colors hover:border-white/40 hover:text-[#F5F3EF]"
                  >
                    Edit Bag
                  </button>
                  <button
                    type="button"
                    onClick={handleCompleteAndClear}
                    className="min-h-[40px] rounded-full border border-[rgba(201,162,39,0.22)] px-3 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#9A958E] transition-colors hover:border-[#C9A227] hover:text-[#C9A227]"
                  >
                    Clear &amp; Done
                  </button>
                </div>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
              <ShoppingBag
                className="h-9 w-9 text-[#C9A227]/60"
                strokeWidth={1.25}
              />
              <div className="space-y-1.5">
                <p className="font-serif text-2xl text-[#F5F3EF]">
                  Your bag is currently empty.
                </p>
                <p className="max-w-[28ch] text-xs leading-relaxed text-[#9A958E]">
                  Explore our GRA Benin City selection of luxury timepieces,
                  silk-cotton shirts, and leather travel goods.
                </p>
              </div>
              <a
                href="#collection"
                onClick={onClose}
                className="mt-2 inline-flex min-h-[42px] items-center rounded-full border border-[#C9A227]/60 px-6 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#C9A227] transition-colors hover:bg-[#C9A227] hover:text-[#0A0A0A]"
              >
                Explore Collection
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized Bag List */}
              <ul className="space-y-3">
                {cart.map((item) => {
                  const productMatch = products.find(
                    (p) => p.id === item.productId
                  );
                  return (
                    <li
                      key={item.key}
                      data-testid={`cart-item-${item.productId}`}
                      className="flex gap-4 rounded-xl border border-white/[0.1] bg-white/[0.03] p-3.5"
                    >
                      <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg border border-white/[0.1] bg-[#0A0A0A]">
                        <LuxuryImage
                          src={productMatch?.image ?? ''}
                          alt={item.name}
                          sizes="96px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-base leading-snug text-[#F5F3EF]">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-[11px] tracking-wide text-[#9A958E]">
                              {item.variant}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-full text-[#9A958E] transition-colors hover:bg-white/[0.06] hover:text-[#F5F3EF]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-[rgba(201,162,39,0.25)] bg-black/50">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center text-[#9A958E] transition-colors hover:text-[#F5F3EF]"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.75} />
                            </button>
                            <span
                              data-testid={`qty-${item.productId}`}
                              className="min-w-[1.75rem] text-center text-xs tabular-nums text-[#F5F3EF]"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center text-[#9A958E] transition-colors hover:text-[#F5F3EF]"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.75} />
                            </button>
                          </div>

                          <span className="text-sm font-medium tabular-nums text-[#F5F3EF]">
                            {formatNaira(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Subtotal Summary */}
              <div className="space-y-2 border-y border-[rgba(201,162,39,0.18)] py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#9A958E]">Subtotal</span>
                  <span
                    data-testid="cart-subtotal"
                    className="text-base font-semibold tabular-nums text-[#F5F3EF]"
                  >
                    {formatNaira(subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-[#9A958E]">
                  Policy: {config.policy}
                </p>
              </div>

              {/* Concierge Checkout Form */}
              <form
                onSubmit={handlePrepareOrder}
                noValidate
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor="delivery-method"
                    className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#9A958E]"
                  >
                    Dispatch Option
                  </label>
                  <select
                    id="delivery-method"
                    value={deliveryMethod}
                    onChange={(e) =>
                      setDeliveryMethod(e.target.value as DeliveryOption)
                    }
                    className="min-h-[42px] w-full rounded-xl border border-[rgba(201,162,39,0.22)] bg-black/60 px-3.5 py-2 text-xs text-[#F5F3EF] focus:border-[#C9A227] focus:outline-none"
                  >
                    {DELIVERY_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#141414]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="client-name"
                    className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#9A958E]"
                  >
                    Full Name
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="e.g. Osaze Egharevba"
                    className="min-h-[42px] w-full rounded-xl border border-[rgba(201,162,39,0.22)] bg-black/60 px-3.5 py-2 text-sm text-[#F5F3EF] placeholder:text-[#9A958E]/50 focus:border-[#C9A227] focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-[#F2A38C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="client-phone"
                    className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#9A958E]"
                  >
                    WhatsApp / Phone Number
                  </label>
                  <input
                    id="client-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="e.g. 0803 555 0192"
                    className="min-h-[42px] w-full rounded-xl border border-[rgba(201,162,39,0.22)] bg-black/60 px-3.5 py-2 text-sm text-[#F5F3EF] placeholder:text-[#9A958E]/50 focus:border-[#C9A227] focus:outline-none"
                  />
                  {errors.phone && (
                    <p
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-[#F2A38C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="delivery-note"
                    className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#9A958E]"
                  >
                    Delivery Address or Note (Optional)
                  </label>
                  <input
                    id="delivery-note"
                    type="text"
                    value={deliveryNote}
                    onChange={(e) => setDeliveryNote(e.target.value)}
                    placeholder="Street / Estate in Benin, Lagos, Abuja, or Abroad"
                    className="min-h-[42px] w-full rounded-xl border border-[rgba(201,162,39,0.22)] bg-black/60 px-3.5 py-2 text-sm text-[#F5F3EF] placeholder:text-[#9A958E]/50 focus:border-[#C9A227] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  data-testid="prepare-order-button"
                  className="group relative inline-flex min-h-[48px] w-full items-center justify-center overflow-hidden rounded-full bg-[#C9A227] px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#0A0A0A] transition-colors duration-200 hover:bg-[#DAB53F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative">Prepare WhatsApp Order</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </motion.aside>
    </div>
  );
}
