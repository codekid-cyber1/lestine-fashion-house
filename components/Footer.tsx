import type { StoreConfig } from '@/lib/store';

interface FooterProps {
  config: StoreConfig;
}

export default function Footer({ config }: FooterProps) {
  return (
    <footer className="bg-[#0A0A0A] py-12">
      <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
        <div className="space-y-1">
          <p className="font-serif text-lg tracking-[0.26em] uppercase text-[#F5F3EF]">
            {config.brandName}
          </p>
          <p className="text-xs text-[#9A958E]">{config.address}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#9A958E]">
          <span>{config.policy}</span>
          <span aria-hidden="true" className="text-white/25">
            ·
          </span>
          <span>© 2026 {config.brandName}</span>
        </div>
      </div>
    </footer>
  );
}
