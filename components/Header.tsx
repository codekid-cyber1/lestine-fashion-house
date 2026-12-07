'use client';

import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  brandShort: string;
  brandSubtext: string;
  cartCount: number;
  onOpenCart: () => void;
  onSelectTimepieces: () => void;
  onSelectCollection: () => void;
}

export default function Header({
  brandShort,
  brandSubtext,
  cartCount,
  onOpenCart,
  onSelectTimepieces,
  onSelectCollection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(201,162,39,0.2)] bg-black/60 backdrop-blur-xl">
      <div className="mx-auto grid h-16 max-w-[1360px] grid-cols-[44px_1fr_44px] items-center gap-2 px-4 sm:px-8 md:flex md:justify-between md:gap-8 lg:px-12">
        {/* Left on Mobile: Minimal Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F5F3EF] transition-colors duration-200 hover:bg-white/[0.06] hover:text-[#C9A227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>

        {/* Centered on Mobile / Left on Desktop: Brand Wordmark */}
        <a
          href="#top"
          className="group flex flex-col items-center justify-self-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227] md:items-start md:justify-self-start"
        >
          <span className="font-serif text-xl font-medium tracking-[0.28em] text-[#F5F3EF] transition-colors duration-300 group-hover:text-[#C9A227] sm:text-2xl">
            {brandShort}
          </span>
          <span className="text-[8px] font-medium tracking-[0.36em] text-[#9A958E] sm:text-[9px]">
            {brandSubtext}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 md:flex"
        >
          <a
            href="#collection"
            onClick={onSelectCollection}
            className="relative whitespace-nowrap shrink-0 py-1 text-xs font-medium tracking-[0.2em] uppercase text-[#9A958E] transition-colors duration-200 hover:text-[#F5F3EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
          >
            Collection
          </a>
          <a
            href="#collection"
            onClick={onSelectTimepieces}
            className="relative whitespace-nowrap shrink-0 py-1 text-xs font-medium tracking-[0.2em] uppercase text-[#9A958E] transition-colors duration-200 hover:text-[#F5F3EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
          >
            Timepieces
          </a>
          <a
            href="#showroom"
            className="relative whitespace-nowrap shrink-0 py-1 text-xs font-medium tracking-[0.2em] uppercase text-[#9A958E] transition-colors duration-200 hover:text-[#F5F3EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
          >
            Showroom
          </a>
        </nav>

        {/* Right: Mobile Compact Gold Bag Icon w/ Live Badge + Desktop Frosted Bag Pill */}
        <div className="flex items-center justify-end justify-self-end">
          <button
            type="button"
            onClick={onOpenCart}
            data-testid="open-bag-button"
            aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#C9A227] transition-all duration-300 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227] md:h-auto md:w-auto md:min-h-[40px] md:gap-2.5 md:border md:border-[rgba(201,162,39,0.28)] md:bg-black/50 md:px-4 md:py-2 md:text-xs md:font-medium md:tracking-[0.16em] md:uppercase md:text-[#F5F3EF] md:backdrop-blur-xl md:hover:border-[#C9A227]"
          >
            <ShoppingBag
              className="h-5 w-5 text-[#C9A227] md:h-3.5 md:w-3.5"
              strokeWidth={1.6}
            />
            <span className="hidden md:inline">Bag</span>
            <span
              data-testid="bag-count"
              className="absolute -right-0.5 top-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-[#C9A227] px-1 font-sans text-[10px] font-bold tabular-nums text-[#0A0A0A] md:static md:h-5 md:min-w-[1.25rem] md:px-1.5 md:text-[11px] md:font-semibold"
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Frosted Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[rgba(201,162,39,0.2)] bg-black/85 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-2">
            <a
              href="#collection"
              onClick={() => {
                onSelectCollection();
                setMobileMenuOpen(false);
              }}
              className="rounded-lg px-3 py-2.5 text-xs font-medium tracking-[0.2em] uppercase text-[#F5F3EF] transition-colors hover:bg-white/[0.05] hover:text-[#C9A227]"
            >
              Collection
            </a>
            <a
              href="#collection"
              onClick={() => {
                onSelectTimepieces();
                setMobileMenuOpen(false);
              }}
              className="rounded-lg px-3 py-2.5 text-xs font-medium tracking-[0.2em] uppercase text-[#F5F3EF] transition-colors hover:bg-white/[0.05] hover:text-[#C9A227]"
            >
              Timepieces
            </a>
            <a
              href="#showroom"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-xs font-medium tracking-[0.2em] uppercase text-[#F5F3EF] transition-colors hover:bg-white/[0.05] hover:text-[#C9A227]"
            >
              Showroom
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
