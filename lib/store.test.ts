import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addToCart,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  filterProducts,
  formatNaira,
  generateOrderReference,
  getCartCount,
  getCartSubtotal,
  removeFromCart,
  updateCartQuantity,
  validateOrderInput,
  type CartItem,
  type ProductData,
} from './store';

const SAMPLE_PRODUCTS: ProductData[] = [
  {
    id: 'mk-chrono',
    name: 'Michael Kors Chronograph Black & Gold Watch',
    category: 'Watches',
    price: 185000,
    availability: 'In Showroom',
    description: 'Black and champagne gold chronograph.',
    details: ['44mm case'],
    variants: ['44mm Black / Gold'],
    variantLabel: 'Edition',
  },
  {
    id: 'silk-shirt',
    name: 'Noir Silk-Cotton Camp Collar Shirt',
    category: 'Shirts & Apparel',
    price: 78000,
    availability: 'Limited Piece',
    description: 'Silk-cotton shirt.',
    details: ['Italian weave'],
    variants: ['M', 'L'],
    variantLabel: 'Size',
  },
  {
    id: 'weekender-bag',
    name: 'Adesuwa Pebbled Calfskin Weekender',
    category: 'Bags & Footwear',
    price: 295000,
    availability: 'In Showroom',
    description: 'Calfskin travel duffel.',
    details: ['Full-grain leather'],
    variants: ['Obsidian / Champagne'],
    variantLabel: 'Finish',
  },
];

test('formatNaira formats amounts with Naira symbol and comma separators', () => {
  assert.equal(formatNaira(185000), '₦185,000');
  assert.equal(formatNaira(78000), '₦78,000');
  assert.equal(formatNaira(0), '₦0');
  assert.equal(formatNaira(-500), '₦0');
});

test('filterProducts filters accurately by category and preserves all on All', () => {
  assert.equal(filterProducts(SAMPLE_PRODUCTS, 'All').length, 3);
  const watches = filterProducts(SAMPLE_PRODUCTS, 'Watches');
  assert.equal(watches.length, 1);
  assert.equal(watches[0].id, 'mk-chrono');

  const bags = filterProducts(SAMPLE_PRODUCTS, 'Bags & Footwear');
  assert.equal(bags.length, 1);
  assert.equal(bags[0].id, 'weekender-bag');
});

test('cart operations add, increment, decrement, remove, and sum accurately', () => {
  let cart: CartItem[] = [];
  cart = addToCart(cart, SAMPLE_PRODUCTS[0], '44mm Black / Gold');
  cart = addToCart(cart, SAMPLE_PRODUCTS[0], '44mm Black / Gold');
  cart = addToCart(cart, SAMPLE_PRODUCTS[1], 'L');

  assert.equal(getCartCount(cart), 3);
  assert.equal(getCartSubtotal(cart), 185000 * 2 + 78000);

  const watchKey = cart[0].key;
  cart = updateCartQuantity(cart, watchKey, -1);
  assert.equal(getCartCount(cart), 2);
  assert.equal(getCartSubtotal(cart), 185000 + 78000);

  cart = updateCartQuantity(cart, watchKey, -1);
  assert.equal(getCartCount(cart), 1);
  assert.equal(getCartSubtotal(cart), 78000);

  cart = removeFromCart(cart, cart[0].key);
  assert.equal(getCartCount(cart), 0);
  assert.equal(getCartSubtotal(cart), 0);
});

test('validateOrderInput catches empty names and short phone numbers', () => {
  const invalid = validateOrderInput(' ', '123');
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);

  const valid = validateOrderInput('Osaze Egharevba', '+234 803 555 0192');
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('WhatsApp order message and URL contain brand, items, subtotal, and policy', () => {
  const cart = addToCart([], SAMPLE_PRODUCTS[0], '44mm Black / Gold');
  const orderRef = generateOrderReference(4201);
  const msg = buildWhatsAppOrderMessage({
    whatsappNumber: '2348145439489',
    brandName: 'LESTINE FASHION HOUSE',
    policy: 'No Refund — Exchange Only',
    cart,
    deliveryMethod: 'GRA Benin Express Dispatch (Same-Day)',
    customerName: 'Osaze Egharevba',
    customerPhone: '08035550192',
    deliveryNote: 'Golf Course Rd, GRA',
    orderRef,
  });

  assert.match(msg, /LESTINE FASHION HOUSE/);
  assert.match(msg, /Michael Kors Chronograph Black & Gold Watch/);
  assert.match(msg, /₦185,000/);
  assert.match(msg, /No Refund — Exchange Only/);
  assert.match(msg, /LST-5201/);

  const url = buildWhatsAppOrderUrl({
    whatsappNumber: '2348145439489',
    brandName: 'LESTINE FASHION HOUSE',
    policy: 'No Refund — Exchange Only',
    cart,
    deliveryMethod: 'GRA Benin Express Dispatch (Same-Day)',
    customerName: 'Osaze Egharevba',
    customerPhone: '08035550192',
    orderRef,
  });

  assert.ok(url.startsWith('https://wa.me/2348145439489?text='));
});
