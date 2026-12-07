'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import {
  addToCart,
  filterProducts,
  getCartCount,
  removeFromCart,
  updateCartQuantity,
  type CartItem,
  type ProductCategory,
  type StoreConfig,
} from '@/lib/store';
import heroChronographImg from '@/src/assets/images/lestine_hero_chronograph_1796651927878.jpg';
import mkChronoStudioImg from '@/src/assets/images/lestine_mk_chrono_studio_1796653697066.jpg';
import watchAutomaticImg from '@/src/assets/images/lestine_watch_automatic_1796651928369.jpg';
import shirtSilkImg from '@/src/assets/images/lestine_shirt_silk_1796651927741.jpg';
import knitPoloImg from '@/src/assets/images/lestine_knit_polo_1796651928561.jpg';
import bagWeekenderImg from '@/src/assets/images/lestine_bag_weekender_1796651928643.jpg';
import footwearLoafersImg from '@/src/assets/images/lestine_footwear_loafers_1796651928932.jpg';

import Header from './Header';
import HeroSection from './HeroSection';
import LuxuryMarquee from './LuxuryMarquee';
import ProductCatalog, { type StoreProduct } from './ProductCatalog';
import ProductModal from './ProductModal';
import CartDrawer from './CartDrawer';
import ShowroomSection from './ShowroomSection';
import Footer from './Footer';

/**
 * ============================================================================
 * LESTINE FASHION HOUSE — EASY STORE CONFIGURATION
 * Update store numbers, address, policy, or product catalog items below.
 * ============================================================================
 */
export const STORE_CONFIG: StoreConfig = {
  brandName: 'LESTINE FASHION HOUSE',
  brandShort: 'LESTINE',
  brandSubtext: 'FASHION HOUSE',
  whatsappNumber: '2348145439489',
  address: '75 Adesuwa Rd, GRA, Benin City, Edo State',
  cityTag: 'GRA Benin City',
  policy: 'No Refund — Exchange Only',
  hours: 'Monday – Saturday · 9:30 AM – 7:00 PM WAT',
};

export const PRODUCTS: StoreProduct[] = [
  {
    id: 'mk-chronograph-black-gold',
    name: 'Michael Kors Chronograph Black & Gold Watch',
    category: 'Watches',
    price: 185000,
    availability: 'In Showroom',
    image: mkChronoStudioImg,
    description:
      'Matte black stainless-steel chronograph framed by champagne gold indices, recessed sub-dials, and a supple stitched black leather strap. Curated for sharp evening tailoring and boardroom wear.',
    details: [
      '44mm brushed matte black PVD case',
      'Champagne gold hands, crown & pushers',
      'Three-subdial quartz chronograph movement',
      'Presented in original collector box',
    ],
    variantLabel: 'Case Edition',
    variants: ['44mm Matte Black / Gold'],
  },
  {
    id: 'atelier-rose-gold-automatic',
    name: 'Atelier Rose-Gold & Obsidian Automatic Watch',
    category: 'Watches',
    price: 240000,
    availability: 'Limited Piece',
    image: watchAutomaticImg,
    description:
      'Minimalist rose-gold bezel paired with a deep obsidian sunray dial, quick-set date aperture, and hand-stitched alligator-embossed calfskin strap.',
    details: [
      '40mm rose-gold tone stainless steel',
      'Sapphire-coated mineral crystal',
      'Automatic self-winding calibre',
      'Water-resistant to 50 metres',
    ],
    variantLabel: 'Strap Fit',
    variants: ['40mm Black Alligator'],
  },
  {
    id: 'noir-silk-camp-shirt',
    name: 'Noir Silk-Cotton Camp Collar Shirt',
    category: 'Shirts & Apparel',
    price: 78000,
    availability: 'In Showroom',
    image: shirtSilkImg,
    description:
      'Fluid, breathable silk-cotton shirting cut with a relaxed Italian camp collar and genuine mother-of-pearl buttons. Designed to drape cleanly under lightweight tailoring or worn solo.',
    details: [
      '55% Mulberry Silk, 45% Long-Staple Cotton',
      'Genuine mother-of-pearl button placket',
      'Tailored boxy silhouette with clean hem',
    ],
    variantLabel: 'Size',
    variants: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'espresso-merino-knit-polo',
    name: 'Fine-Gauge Espresso Merino Knit Polo',
    category: 'Shirts & Apparel',
    price: 95000,
    availability: 'In Showroom',
    image: knitPoloImg,
    description:
      'Finely spun dark espresso-charcoal merino wool knit polo featuring a structured collar and horn-toned buttons. Lightweight enough for Benin evenings while holding a crisp architectural shoulder.',
    details: [
      '100% extra-fine Italian merino wool',
      'Breathable 14-gauge knit structure',
      'Ribbed cuffs and waist for clean tuck',
    ],
    variantLabel: 'Size',
    variants: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'adesuwa-calfskin-weekender',
    name: 'Adesuwa Pebbled Calfskin Weekender Duffel',
    category: 'Bags & Footwear',
    price: 295000,
    availability: 'Limited Piece',
    image: bagWeekenderImg,
    description:
      'Structured overnight travel duffel crafted from full-grain pebbled black calfskin with understated brushed champagne hardware, rolled leather handles, and detachable shoulder strap.',
    details: [
      'Full-grain Italian pebbled calfskin',
      'Brushed champagne brass zip & clasps',
      'Cabin-compliant overnight dimensions (50cm)',
    ],
    variantLabel: 'Finish',
    variants: ['Obsidian / Champagne'],
  },
  {
    id: 'italian-suede-penny-loafers',
    name: 'Handcrafted Suede & Calfskin Penny Loafers',
    category: 'Bags & Footwear',
    price: 165000,
    availability: 'In Showroom',
    image: footwearLoafersImg,
    description:
      'Velvet-finish black suede apron contrasted with burnished espresso calfskin strap and heel counter, finished on a Blake-stitched leather sole.',
    details: [
      'Water-repellent Italian suede & calfskin',
      'Full vegetable-tanned leather lining',
      'Blake-stitched stacked leather sole',
    ],
    variantLabel: 'EU Size',
    variants: ['41', '42', '43', '44', '45'],
  },
];

const CART_STORAGE_KEY = 'lestine_fashion_house_bag_v1';
const EMPTY_CART_JSON = '[]';
const cartListeners = new Set<() => void>();

function subscribeToCart(callback: () => void) {
  cartListeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === CART_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    cartListeners.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function getCartSnapshot(): string {
  try {
    return window.localStorage.getItem(CART_STORAGE_KEY) ?? EMPTY_CART_JSON;
  } catch {
    return EMPTY_CART_JSON;
  }
}

function getServerCartSnapshot(): string {
  return EMPTY_CART_JSON;
}

function writeStoredCart(nextCart: CartItem[]) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart));
  } catch {
    // Ignore storage quota errors
  }
  cartListeners.forEach((listener) => listener());
}

export default function LestineStorefront() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>('All');
  const [quickViewProduct, setQuickViewProduct] =
    useState<StoreProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const rawCartJson = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  );

  let cart: CartItem[] = [];
  try {
    const parsed = JSON.parse(rawCartJson);
    if (Array.isArray(parsed)) {
      cart = parsed;
    }
  } catch {
    cart = [];
  }

  const updateCart = useCallback(
    (updater: (prev: CartItem[]) => CartItem[]) => {
      let current: CartItem[] = [];
      try {
        const parsed = JSON.parse(getCartSnapshot());
        if (Array.isArray(parsed)) current = parsed;
      } catch {
        current = [];
      }
      writeStoredCart(updater(current));
    },
    []
  );

  const filteredProducts = filterProducts(PRODUCTS, selectedCategory);
  const cartCount = getCartCount(cart);

  const handleAddToBag = (product: StoreProduct, variant?: string) => {
    const chosenVariant = variant ?? product.variants[0] ?? 'Standard';
    updateCart((prev) => addToCart(prev, product, chosenVariant));
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) =>
        current === product.id ? null : current
      );
    }, 1200);
  };

  const handleUpdateQty = (itemKey: string, delta: number) => {
    updateCart((prev) => updateCartQuantity(prev, itemKey, delta));
  };

  const handleRemoveItem = (itemKey: string) => {
    updateCart((prev) => removeFromCart(prev, itemKey));
  };

  const handleClearCart = () => {
    writeStoredCart([]);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F3EF]">
      <Header
        brandShort={STORE_CONFIG.brandShort}
        brandSubtext={STORE_CONFIG.brandSubtext}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCollection={() => setSelectedCategory('All')}
        onSelectTimepieces={() => setSelectedCategory('Watches')}
      />

      <main>
        <HeroSection
          heroImage={heroChronographImg}
          address={STORE_CONFIG.address}
          onExploreTimepieces={() => setSelectedCategory('Watches')}
        />

        <LuxuryMarquee />

        <ProductCatalog
          products={filteredProducts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onQuickView={(product) => setQuickViewProduct(product)}
          onAddToBag={handleAddToBag}
          recentlyAddedId={recentlyAddedId}
        />

        <ShowroomSection config={STORE_CONFIG} />
      </main>

      <Footer config={STORE_CONFIG} />

      {quickViewProduct && (
        <ProductModal
          key={quickViewProduct.id}
          product={quickViewProduct}
          policy={STORE_CONFIG.policy}
          onClose={() => setQuickViewProduct(null)}
          onAddToBag={handleAddToBag}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        products={PRODUCTS}
        config={STORE_CONFIG}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
