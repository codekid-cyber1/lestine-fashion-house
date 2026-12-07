'use client';

import { useState } from 'react';
import type { StaticImageData } from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import {
  CATEGORIES,
  formatNaira,
  type ProductCategory,
  type ProductData,
} from '@/lib/store';
import LuxuryImage from './LuxuryImage';

export interface StoreProduct extends ProductData {
  image: string | StaticImageData;
}

interface ProductCatalogProps {
  products: readonly StoreProduct[];
  selectedCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onQuickView: (product: StoreProduct) => void;
  onAddToBag: (product: StoreProduct, variant?: string) => void;
  recentlyAddedId: string | null;
}

const CATEGORY_DISPLAY_LABELS: Record<ProductCategory, string> = {
  All: 'All',
  Watches: 'Watches',
  'Shirts & Apparel': 'Shirts',
  'Bags & Footwear': 'Bags & Shoes',
};

export default function ProductCatalog({
  products,
  selectedCategory,
  onSelectCategory,
  onQuickView,
  onAddToBag,
  recentlyAddedId,
}: ProductCatalogProps) {
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});

  const getChosenVariant = (product: StoreProduct) =>
    selectedVariants[product.id] ?? product.variants[0] ?? 'Standard';

  const handleSelectVariant = (productId: string, variant: string) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variant }));
  };

  return (
    <section
      id="collection"
      className="relative overflow-hidden border-b border-[rgba(201,162,39,0.16)] bg-[#0A0A0A] py-12 sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Bronze Glow */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift-reverse pointer-events-none absolute -left-24 top-1/3 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.11)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        {/* Section Header + Single-Row Horizontal Category Pills */}
        <div className="flex flex-col justify-between gap-5 pb-7 sm:gap-7 sm:pb-10 lg:flex-row lg:items-end">
          <div className="space-y-1.5 sm:space-y-3">
            <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-[#C9A227] sm:text-[11px]">
              Curated Archive
            </p>
            <h2 className="font-serif text-2xl font-normal tracking-[-0.015em] text-[#F5F3EF] sm:text-4xl lg:text-5xl">
              The House Selection
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:rounded-full sm:border sm:border-[rgba(201,162,39,0.2)] sm:bg-black/60 sm:p-1.5 sm:backdrop-blur-xl"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const label = CATEGORY_DISPLAY_LABELS[category];
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] sm:border-transparent sm:text-xs ${
                    isActive
                      ? 'border-[#C9A227] bg-[#C9A227] font-semibold text-[#0A0A0A] shadow-[0_0_20px_rgba(201,162,39,0.28)]'
                      : 'border-white/[0.12] bg-[#141414]/85 text-[#9A958E] hover:border-[rgba(201,162,39,0.35)] hover:text-[#F5F3EF] sm:bg-transparent sm:hover:bg-white/[0.06]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Mobile / 3-Column Desktop Luxury Product Grid */}
        {products.length === 0 ? (
          <div className="rounded-2xl border border-[rgba(201,162,39,0.2)] bg-black/50 py-16 text-center backdrop-blur-xl">
            <p className="font-serif text-2xl text-[#F5F3EF]">
              No pieces currently listed in this category.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="mt-5 rounded-full border border-[#C9A227]/40 px-6 py-2.5 text-xs tracking-[0.16em] uppercase text-[#F5F3EF] transition-colors hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]"
            >
              View Full Collection
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-7"
          >
            {products.map((product, index) => {
              const isAdded = recentlyAddedId === product.id;
              const chosenVariant = getChosenVariant(product);

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  data-testid={`product-card-${product.id}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C9A227]/25 bg-[#141414]/80 transition-all duration-500 hover:border-[rgba(201,162,39,0.55)] hover:shadow-[0_18px_50px_rgba(0,0,0,0.65),0_0_28px_rgba(201,162,39,0.08)]"
                >
                  {/* Subtle Gold Border-Glow Sweep Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[rgba(201,162,39,0.09)] to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
                  />

                  {/* Framed 4:3 Studio Media */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0B0B]">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Inspect ${product.name}`}
                      className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
                    >
                      <LuxuryImage
                        src={product.image}
                        alt={product.name}
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10 opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </button>

                    {/* Top-Right Quick View Arrow Pill */}
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Quick view ${product.name}`}
                      className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(201,162,39,0.28)] bg-black/60 text-[#F5F3EF] backdrop-blur-xl transition-all duration-300 hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A] sm:right-3 sm:top-3 sm:h-8 sm:w-8 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>

                    {/* Desktop Hover Slide-Up Glassmorphic Size Dock */}
                    <div className="absolute inset-x-3 bottom-3 hidden items-center justify-between gap-2 rounded-full border border-[rgba(201,162,39,0.25)] bg-black/65 px-2.5 py-1.5 backdrop-blur-xl transition-all duration-300 ease-out lg:flex lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
                      <div
                        role="group"
                        aria-label={`Choose ${product.variantLabel} for ${product.name}`}
                        className="flex items-center gap-1 overflow-x-auto"
                      >
                        {product.variants.map((variant) => {
                          const selected = chosenVariant === variant;
                          return (
                            <button
                              key={variant}
                              type="button"
                              onClick={() =>
                                handleSelectVariant(product.id, variant)
                              }
                              aria-pressed={selected}
                              className={`min-h-[28px] shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium tracking-wider transition-colors duration-200 ${
                                selected
                                  ? 'bg-[#C9A227] font-semibold text-[#0A0A0A]'
                                  : 'text-[#F5F3EF]/80 hover:bg-white/[0.1] hover:text-[#F5F3EF]'
                              }`}
                            >
                              {variant}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToBag(product, chosenVariant)}
                        aria-label={`Quick add ${product.name} (${chosenVariant}) to bag`}
                        className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-3 text-[10px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${
                          isAdded
                            ? 'bg-[#C9A227] text-[#0A0A0A]'
                            : 'border border-[rgba(201,162,39,0.4)] bg-white/[0.06] text-[#F5F3EF] hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3 w-3" strokeWidth={2.25} />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3" strokeWidth={2} />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Minimal Editorial Card Footer */}
                  <div className="relative flex flex-1 flex-col justify-between gap-2.5 p-3 sm:gap-4 sm:p-5 lg:p-6">
                    <div className="space-y-1 sm:space-y-2">
                      <p className="truncate text-[9px] font-medium tracking-[0.14em] uppercase text-[#9A958E] sm:text-[11px] sm:tracking-[0.18em]">
                        <span>{CATEGORY_DISPLAY_LABELS[product.category]}</span>
                        <span className="mx-1.5 text-white/25 sm:mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#C9A227]">
                          {product.availability}
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
                      >
                        <h3 className="line-clamp-2 font-serif text-[15px] font-normal leading-snug text-[#F5F3EF] transition-colors duration-200 group-hover:text-[#F5F3EF] sm:text-xl lg:text-[22px]">
                          {product.name}
                        </h3>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 sm:gap-3 sm:pt-4">
                      <p className="text-xs font-medium tabular-nums tracking-wide text-[#F5F3EF] sm:text-base">
                        {formatNaira(product.price)}
                      </p>

                      <button
                        type="button"
                        onClick={() => onAddToBag(product, chosenVariant)}
                        aria-label={`Add ${product.name} to bag`}
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] sm:h-10 sm:w-10 ${
                          isAdded
                            ? 'border-[#C9A227] bg-[#C9A227] text-[#0A0A0A] shadow-[0_0_16px_rgba(201,162,39,0.4)]'
                            : 'border-[rgba(201,162,39,0.3)] bg-black/50 text-[#F5F3EF] hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]'
                        }`}
                      >
                        {isAdded ? (
                          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
                        ) : (
                          <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.75} />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
