export type ProductCategory =
  | 'All'
  | 'Watches'
  | 'Shirts & Apparel'
  | 'Bags & Footwear';

export type ProductItemCategory = Exclude<ProductCategory, 'All'>;

export interface StoreConfig {
  brandName: string;
  brandShort: string;
  brandSubtext: string;
  whatsappNumber: string;
  address: string;
  cityTag: string;
  policy: string;
  hours: string;
}

export interface ProductData {
  id: string;
  name: string;
  category: ProductItemCategory;
  price: number;
  availability: string;
  description: string;
  details: string[];
  variants: string[];
  variantLabel: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: ProductItemCategory;
  price: number;
  variant: string;
  quantity: number;
}

export const CATEGORIES: ProductCategory[] = [
  'All',
  'Watches',
  'Shirts & Apparel',
  'Bags & Footwear',
];

export const DELIVERY_OPTIONS = [
  'GRA Benin Express Dispatch (Same-Day)',
  'Nationwide Courier (Nigeria · 24–72 hrs)',
  'Worldwide DHL Express',
  'Showroom Pickup — 75 Adesuwa Rd, GRA',
] as const;

export type DeliveryOption = (typeof DELIVERY_OPTIONS)[number];

/**
 * Formats an integer Naira amount with thousand separators (e.g. 185000 -> "₦185,000").
 */
export function formatNaira(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  const formatted = safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `₦${formatted}`;
}

export function filterProducts<T extends { category: ProductItemCategory }>(
  products: readonly T[],
  category: ProductCategory
): T[] {
  if (category === 'All') {
    return [...products];
  }
  return products.filter((item) => item.category === category);
}

export function buildCartItemKey(productId: string, variant: string): string {
  return `${productId}::${variant.trim()}`;
}

export function addToCart(
  cart: readonly CartItem[],
  product: Pick<ProductData, 'id' | 'name' | 'category' | 'price'>,
  variant = 'Standard'
): CartItem[] {
  const cleanVariant = variant.trim() || 'Standard';
  const key = buildCartItemKey(product.id, cleanVariant);
  const existing = cart.find((item) => item.key === key);

  if (existing) {
    return cart.map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + 1 } : item
    );
  }

  return [
    ...cart,
    {
      key,
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      variant: cleanVariant,
      quantity: 1,
    },
  ];
}

export function updateCartQuantity(
  cart: readonly CartItem[],
  itemKey: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) => {
      if (item.key !== itemKey) return item;
      return { ...item, quantity: item.quantity + delta };
    })
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(
  cart: readonly CartItem[],
  itemKey: string
): CartItem[] {
  return cart.filter((item) => item.key !== itemKey);
}

export function getCartCount(cart: readonly CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartSubtotal(cart: readonly CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export interface OrderValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    phone?: string;
  };
}

export function validateOrderInput(
  customerName: string,
  customerPhone: string
): OrderValidationResult {
  const errors: { name?: string; phone?: string } = {};
  const trimmedName = customerName.trim();
  const digitsOnly = customerPhone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateOrderReference(seed?: number): string {
  const num =
    typeof seed === 'number'
      ? Math.abs(Math.floor(seed)) % 9000 + 1000
      : Math.floor(1000 + Math.random() * 9000);
  return `LST-${num}`;
}

export interface WhatsAppOrderParams {
  whatsappNumber: string;
  brandName: string;
  policy: string;
  cart: readonly CartItem[];
  deliveryMethod: string;
  customerName: string;
  customerPhone: string;
  deliveryNote?: string;
  orderRef: string;
}

export function buildWhatsAppOrderMessage(params: WhatsAppOrderParams): string {
  const subtotal = getCartSubtotal(params.cart);
  const lines = params.cart.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.variant}) × ${item.quantity} — ${formatNaira(
        item.price * item.quantity
      )}`
  );

  const noteLine = params.deliveryNote?.trim()
    ? `\nDelivery Note: ${params.deliveryNote.trim()}`
    : '';

  return [
    `Hello ${params.brandName},`,
    `I would like to place order ${params.orderRef}:`,
    '',
    ...lines,
    '',
    `Subtotal: ${formatNaira(subtotal)}`,
    `Delivery: ${params.deliveryMethod}`,
    `Client: ${params.customerName.trim()} (${params.customerPhone.trim()})${noteLine}`,
    `Store Policy Acknowledged: ${params.policy}`,
  ].join('\n');
}

export function buildWhatsAppOrderUrl(params: WhatsAppOrderParams): string {
  const cleanNumber = params.whatsappNumber.replace(/\D/g, '');
  const text = buildWhatsAppOrderMessage(params);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}
