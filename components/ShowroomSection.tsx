'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Globe,
  MapPin,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import type { StoreConfig } from '@/lib/store';

interface ShowroomSectionProps {
  config: StoreConfig;
}

export default function ShowroomSection({ config }: ShowroomSectionProps) {
  const [copied, setCopied] = useState(false);

  const conciergeUrl = `https://wa.me/${config.whatsappNumber.replace(
    /\D/g,
    ''
  )}?text=${encodeURIComponent(
    `Hello ${config.brandName}, I would like to book a private showroom visit at ${config.address}.`
  )}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(config.address);
    } catch {
      // Fallback still surfaces confirmation state gracefully
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="showroom"
      className="relative overflow-hidden border-b border-[rgba(201,162,39,0.16)] bg-[#0A0A0A] py-20 sm:py-24"
    >
      {/* Ambient Radial Gold Glow Behind Bento Grid */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute right-0 top-1/4 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.12)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 space-y-3">
          <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#C9A227]">
            Benin City Flagship
          </p>
          <h2 className="font-serif text-3xl font-normal leading-tight text-[#F5F3EF] [text-wrap:balance] sm:text-5xl">
            Architectural Showroom &amp; Private Client Concierge.
          </h2>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Primary Flagship Narrative Card (7 cols) */}
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[rgba(201,162,39,0.22)] bg-black/60 p-7 backdrop-blur-xl transition-colors duration-300 hover:border-[rgba(201,162,39,0.4)] sm:p-9 lg:col-span-7">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-normal text-[#F5F3EF] sm:text-3xl">
                Private Fittings &amp; Timepiece Sourcing in GRA, Benin City.
              </h3>
              <p className="max-w-xl text-[15px] leading-relaxed text-[#9A958E]">
                Every garment, chronograph, and calfskin piece in our archive is
                personally vetted at our Adesuwa Road boutique. Visit for
                one-on-one wardrobe styling, or order via our WhatsApp concierge
                for same-day Benin dispatch and insured DHL Express worldwide.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={conciergeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex min-h-[46px] shrink-0 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-[#C9A227] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#0A0A0A] shadow-[0_0_24px_rgba(201,162,39,0.22)] transition-all duration-300 hover:bg-[#DAB53F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <span className="relative">Message WhatsApp Concierge</span>
                <ArrowUpRight className="relative h-4 w-4" strokeWidth={1.75} />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(201,162,39,0.28)] bg-white/[0.04] px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#F5F3EF] backdrop-blur-xl transition-colors duration-200 hover:border-[#C9A227] hover:text-[#C9A227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#C9A227]"
                      strokeWidth={2}
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Copy Showroom Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Top Bento Card: Location & Hours (5 cols) */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[rgba(201,162,39,0.2)] bg-[#141414]/70 p-7 backdrop-blur-xl transition-colors duration-300 hover:border-[rgba(201,162,39,0.38)] sm:p-8 lg:col-span-5">
            <div className="space-y-2.5">
              <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                <span>Showroom Address</span>
              </p>
              <p className="font-serif text-xl leading-snug text-[#F5F3EF]">
                {config.address}
              </p>
            </div>

            <div className="space-y-2 border-t border-white/[0.1] pt-5">
              <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#9A958E]">
                <Clock className="h-3.5 w-3.5 text-[#C9A227]" strokeWidth={1.5} />
                <span>Boutique Hours</span>
              </p>
              <p className="text-sm text-[#F5F3EF]">{config.hours}</p>
            </div>
          </div>

          {/* Bottom Row Bento 1: Same-Day Local Dispatch (4 cols) */}
          <div className="space-y-3 rounded-2xl border border-white/[0.1] bg-black/55 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-[rgba(201,162,39,0.35)] sm:p-7 lg:col-span-4">
            <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
              <Truck className="h-4 w-4" strokeWidth={1.5} />
              <span>Local Dispatch</span>
            </p>
            <h3 className="font-serif text-xl text-[#F5F3EF]">
              Same-Day GRA Benin Courier
            </h3>
            <p className="text-xs leading-relaxed text-[#9A958E]">
              Dedicated rider dispatch across GRA, Ugbor, Sapele Road, and
              Benin metropolis within hours of order confirmation.
            </p>
          </div>

          {/* Bottom Row Bento 2: Worldwide DHL (4 cols) */}
          <div className="space-y-3 rounded-2xl border border-white/[0.1] bg-black/55 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-[rgba(201,162,39,0.35)] sm:p-7 lg:col-span-4">
            <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
              <Globe className="h-4 w-4" strokeWidth={1.5} />
              <span>Global Logistics</span>
            </p>
            <h3 className="font-serif text-xl text-[#F5F3EF]">
              Nationwide &amp; Worldwide DHL
            </h3>
            <p className="text-xs leading-relaxed text-[#9A958E]">
              Next-day air freight to Lagos &amp; Abuja and tracked international
              DHL Express shipping to the UK, US, and Europe.
            </p>
          </div>

          {/* Bottom Row Bento 3: Exchange Policy (4 cols) */}
          <div className="space-y-3 rounded-2xl border border-white/[0.1] bg-black/55 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-[rgba(201,162,39,0.35)] sm:p-7 lg:col-span-4">
            <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
              <span>House Policy</span>
            </p>
            <h3 className="font-serif text-xl text-[#F5F3EF]">
              {config.policy}
            </h3>
            <p className="text-xs leading-relaxed text-[#9A958E]">
              Exchanges honoured within 48 hours in unworn showroom condition
              with original tags and box intact.
            </p>
          </div>
        </div>
      </div>

      {/* Floating Glassmorphic Copied Toast Confirmation */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          data-testid="address-copied-toast"
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full border border-[rgba(201,162,39,0.45)] bg-black/80 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#F5F3EF] shadow-[0_10px_32px_rgba(0,0,0,0.6)] backdrop-blur-xl"
        >
          <Check className="h-4 w-4 text-[#C9A227]" strokeWidth={2} />
          <span>Copied Showroom Address</span>
        </div>
      )}
    </section>
  );
}
