'use client';

const MARQUEE_TEXT =
  '75 ADESUWA RD, GRA BENIN CITY  ✦  CURATED TIMEPIECES & MENSWEAR  ✦  SAME-DAY BENIN DISPATCH  ✦  WORLDWIDE DELIVERY  ✦  EXCHANGE ONLY';

export default function LuxuryMarquee() {
  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-[rgba(201,162,39,0.2)] bg-black/60 py-3.5 backdrop-blur-xl"
      aria-label="Lestine Fashion House dispatch and showroom highlights"
    >
      <span className="sr-only">{MARQUEE_TEXT}</span>
      <div aria-hidden="true" className="animate-marquee select-none">
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="whitespace-nowrap px-6 text-[11px] font-medium tracking-[0.26em] uppercase text-[#9A958E]"
          >
            {MARQUEE_TEXT.split('✦').map((segment, segIdx, arr) => (
              <span key={segIdx}>
                <span className={segIdx % 2 === 0 ? 'text-[#F5F3EF]/85' : 'text-[#9A958E]'}>
                  {segment.trim()}
                </span>
                {segIdx < arr.length - 1 && (
                  <span className="mx-5 text-[#C9A227]">✦</span>
                )}
              </span>
            ))}
            <span className="ml-5 text-[#C9A227]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
