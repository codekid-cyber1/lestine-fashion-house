'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { formatNaira } from '@/lib/store';
import type { StoreProduct } from './ProductCatalog';
import LuxuryImage from './LuxuryImage';

interface ProductModalProps {
  product: StoreProduct;
  policy: string;
  onClose: () => void;
  onAddToBag: (product: StoreProduct, variant: string) => void;
}

export default function ProductModal({
  product,
  policy,
  onClose,
  onAddToBag,
}: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants[0] ?? 'Standard'
  );
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleAdd = () => {
    onAddToBag(product, selectedVariant);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-[rgba(201,162,39,0.28)] bg-[#0E0E0E]/95 backdrop-blur-2xl md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[rgba(201,162,39,0.25)] bg-black/70 text-[#F5F3EF] backdrop-blur-xl transition-colors hover:border-[#C9A227] hover:text-[#C9A227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        {/* Left Image */}
        <div className="relative aspect-[4/3] w-full border-b border-white/[0.1] bg-[#0A0A0A] md:col-span-6 md:aspect-auto md:min-h-[460px] md:border-b-0 md:border-r">
          <LuxuryImage
            src={product.image}
            alt={product.name}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right Details & Purchase Module */}
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-6">
          <div className="space-y-5">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#9A958E]">
              <span>{product.category}</span>
              <span className="mx-2 text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="text-[#C9A227]">{product.availability}</span>
            </p>

            <h2
              id="modal-product-title"
              className="pr-10 font-serif text-2xl font-normal leading-snug text-[#F5F3EF] sm:text-3xl"
            >
              {product.name}
            </h2>

            <p className="text-xl font-medium tabular-nums text-[#F5F3EF]">
              {formatNaira(product.price)}
            </p>

            <p className="text-sm leading-relaxed text-[#9A958E]">
              {product.description}
            </p>

            {/* Craftsmanship Highlights */}
            <ul className="space-y-2 border-t border-white/[0.1] pt-4 text-xs text-[#9A958E]">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#C9A227]"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {/* Glassmorphic Variant / Size Pills */}
            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#9A958E]">
                Select {product.variantLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      aria-pressed={active}
                      className={`min-h-[38px] whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] ${
                        active
                          ? 'border-[#C9A227] bg-[#C9A227] font-semibold text-[#0A0A0A]'
                          : 'border-[rgba(201,162,39,0.22)] bg-black/50 text-[#F5F3EF] hover:border-[#C9A227]/60'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/[0.1] pt-5">
            <button
              type="button"
              onClick={handleAdd}
              className="group relative inline-flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#C9A227] px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#0A0A0A] transition-all duration-300 hover:bg-[#DAB53F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              {justAdded ? (
                <>
                  <Check className="relative h-4 w-4" strokeWidth={2} />
                  <span className="relative">Added to Bag</span>
                </>
              ) : (
                <span className="relative">
                  Add to Bag — {formatNaira(product.price)}
                </span>
              )}
            </button>

            <p className="flex items-center justify-center gap-2 text-[11px] tracking-[0.08em] text-[#9A958E]">
              <ShieldCheck
                className="h-3.5 w-3.5 text-[#C9A227]"
                strokeWidth={1.5}
              />
              <span>Store Policy: {policy}</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
