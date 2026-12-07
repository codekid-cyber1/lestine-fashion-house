'use client';

import type { StaticImageData } from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Globe, Sparkles } from 'lucide-react';
import LuxuryImage from './LuxuryImage';

interface HeroSectionProps {
  heroImage: string | StaticImageData;
  address: string;
  onExploreTimepieces: () => void;
}

export default function HeroSection({
  heroImage,
  address,
  onExploreTimepieces,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A0A0A] md:pt-14 md:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Ambient Radial Gold & Warm Bronze Glow Orbs */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -top-28 left-1/4 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.16)_0%,rgba(201,162,39,0.03)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-drift-reverse pointer-events-none absolute right-[-6%] top-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(164,120,42,0.14)_0%,rgba(120,86,28,0.03)_50%,transparent_75%)] blur-3xl"
      />

      {/* MOBILE COMPACT ABOVE-THE-FOLD EDITORIAL HERO */}
      <div className="relative h-[68vh] min-h-[470px] max-h-[580px] w-full overflow-hidden md:hidden">
        <LuxuryImage
          src={heroImage}
          alt="Tailored black wool jacket cuff with a matte black and champagne gold chronograph timepiece"
          priority
          sizes="100vw"
          className="object-cover object-[48%_38%]"
        />

        {/* Smooth Dark Bottom Gradient Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 via-42% to-black/25"
        />

        {/* Mobile Overlay Content Seated Over Lower Gradient */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-7 text-center">
          <p className="whitespace-nowrap text-[10px] font-medium tracking-[0.2em] uppercase text-[#C9A227]">
            GRA BENIN • WORLDWIDE DELIVERY
          </p>

          <h1 className="mt-2.5 max-w-[18ch] font-serif text-[2rem] font-normal leading-[1.06] tracking-[-0.02em] text-[#F5F3EF] [text-wrap:balance]">
            Sharp Men&apos;s Luxury Wear, Timepieces &amp; Accessories.
          </h1>

          {/* Side-by-Side Single-Row Pill Buttons */}
          <div className="mt-5 grid w-full max-w-[332px] grid-cols-2 gap-2.5">
            <a
              href="#collection"
              className="group relative inline-flex min-h-[42px] items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[#C9A227] px-3 py-2 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#0A0A0A] shadow-[0_0_24px_rgba(201,162,39,0.28)] transition-colors hover:bg-[#DAB53F]"
            >
              <span>Explore Collection</span>
            </a>

            <a
              href="#showroom"
              className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-full border border-[rgba(201,162,39,0.35)] bg-black/55 px-3 py-2 text-[11px] font-medium tracking-[0.08em] uppercase text-[#F5F3EF] backdrop-blur-xl transition-colors hover:border-[#C9A227] hover:text-[#C9A227]"
            >
              Visit Showroom
            </a>
          </div>
        </div>
      </div>

      {/* DESKTOP & TABLET ARCHITECTURAL SHOWCASE */}
      <div className="relative hidden md:block">
        {/* Subtle Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:96px_96px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
        />

        <div className="relative mx-auto max-w-[1360px] px-8 lg:px-12">
          <div className="grid grid-cols-12 items-end gap-10 lg:gap-12">
            <div className="col-span-7 space-y-5 lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.28em] uppercase text-[#C9A227]"
              >
                <span>GRA Benin City</span>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span>Worldwide Delivery</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="max-w-4xl font-serif text-5xl font-normal leading-[0.98] tracking-[-0.025em] text-[#F5F3EF] [text-wrap:balance] lg:text-[4.6rem]"
              >
                Sharp Men&apos;s Luxury Wear, Timepieces &amp; Accessories.
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="col-span-5 flex flex-col gap-6 pb-2 lg:col-span-4"
            >
              <p className="text-[15px] leading-relaxed text-[#9A958E]">
                Curated menswear, designer watches, and travel bags from our GRA
                Benin showroom—with express local dispatch and worldwide delivery.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#collection"
                  className="group relative inline-flex min-h-[46px] shrink-0 items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full bg-[#C9A227] px-7 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#0A0A0A] shadow-[0_0_28px_rgba(201,162,39,0.22)] transition-all duration-300 hover:bg-[#DAB53F] hover:shadow-[0_0_36px_rgba(201,162,39,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative">Explore Collection</span>
                  <ArrowRight
                    className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>

                <a
                  href="#showroom"
                  className="group relative inline-flex min-h-[46px] shrink-0 items-center overflow-hidden whitespace-nowrap rounded-full border border-[rgba(201,162,39,0.32)] bg-black/50 px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#F5F3EF] backdrop-blur-xl transition-all duration-300 hover:border-[#C9A227] hover:bg-white/[0.06] hover:text-[#C9A227] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A227]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[rgba(201,162,39,0.18)] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative">Visit Showroom</span>
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative mt-12 rounded-2xl border border-[rgba(201,162,39,0.22)] bg-[#141414]/70 p-3 backdrop-blur-xl"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#0A0A0A] lg:aspect-[21/9]">
              <LuxuryImage
                src={heroImage}
                alt="Tailored black wool jacket cuff with a matte black and champagne gold chronograph timepiece"
                priority
                sizes="(max-width: 1200px) 100vw, 1320px"
                className="object-cover object-[50%_48%]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20"
              />

              <div className="absolute right-5 top-5 max-w-xs rounded-xl border border-[rgba(201,162,39,0.28)] bg-black/65 px-4 py-3 backdrop-blur-xl">
                <div className="flex flex-col gap-1.5">
                  <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F5F3EF]">
                    <Sparkles className="h-3 w-3 text-[#C9A227]" strokeWidth={1.75} />
                    <span>GRA BENIN FLAGSHIP • OPEN</span>
                  </p>
                  <p className="flex items-center gap-2 text-[10px] font-medium tracking-[0.18em] uppercase text-[#9A958E]">
                    <Globe className="h-3 w-3 text-[#C9A227]" strokeWidth={1.5} />
                    <span>WORLDWIDE DHL EXPRESS</span>
                  </p>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
                <div className="space-y-1">
                  <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#C9A227]">
                    Atelier Showcase · {address}
                  </p>
                  <p className="font-serif text-3xl text-[#F5F3EF]">
                    The Obsidian &amp; Gold Chronograph Edition
                  </p>
                </div>

                <a
                  href="#collection"
                  onClick={onExploreTimepieces}
                  className="group inline-flex min-h-[40px] w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(201,162,39,0.35)] bg-black/60 px-5 py-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#F5F3EF] backdrop-blur-xl transition-all duration-300 hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]"
                >
                  <span>View Timepieces</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
