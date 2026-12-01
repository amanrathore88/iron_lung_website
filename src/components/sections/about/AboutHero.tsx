import React, { useEffect, useRef } from 'react';

const heroBannerImages = [
  '/images/about/gallery/gallery-1.jpg',
  '/images/about/gallery/gallery-2.jpg',
  '/images/about/gallery/gallery-3.jpg',
  '/images/about/gallery/gallery-4.jpg',
  '/images/about/gallery/gallery-5.jpg',
  '/images/about/gallery/gallery-6.jpg',
  '/images/about/gallery/gallery-7.jpg',
];

// Double the 7-card set so wrapping happens far outside the visible 7-card arc
const loopImages = [...heroBannerImages, ...heroBannerImages];

// Initial static desktop layout (192px card + 24px gap-6 = 216px center spacing)
const initialDesktopStyles: React.CSSProperties[] = [
  { transform: 'translate3d(-648px, 0, 0) rotateY(60deg) scale(1.10)', opacity: 1, zIndex: 5 },
  { transform: 'translate3d(-432px, 0, 0) rotateY(32deg) scale(0.95)', opacity: 1, zIndex: 7 },
  { transform: 'translate3d(-216px, 0, 0) rotateY(15deg) scale(0.90)', opacity: 1, zIndex: 8 },
  { transform: 'translate3d(0px, 0, 0) rotateY(0deg) scale(0.89)', opacity: 1, zIndex: 10 },
  { transform: 'translate3d(216px, 0, 0) rotateY(-15deg) scale(0.90)', opacity: 1, zIndex: 8 },
  { transform: 'translate3d(432px, 0, 0) rotateY(-32deg) scale(0.95)', opacity: 1, zIndex: 7 },
  { transform: 'translate3d(648px, 0, 0) rotateY(-60deg) scale(1.10)', opacity: 1, zIndex: 5 },
];

const smoothstep = (t: number): number => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};

export const AboutHero: React.FC = () => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const TOTAL_CARDS = loopImages.length; // 14
    const BASE_SPEED = 0.032; // ~32px/sec continuous calm glide
    let offset = 0;
    let isInitialized = false;
    let currentSpeedFactor = prefersReducedMotion ? 0 : 1;
    let lastTime = performance.now();
    let frameId: number;

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const isMd = window.innerWidth >= 768;
      const cardWidth = isMd ? 192 : 160;
      const gap = isMd ? 24 : 16; // matches Tailwind gap-6 (24px) & gap-4 (16px)
      const SPACING = cardWidth + gap;
      const MAX_X = SPACING * 3;
      const LOOP_WIDTH = TOTAL_CARDS * SPACING;
      const HALF_LOOP = LOOP_WIDTH / 2;

      // Start centered on the exact 7-card showcase (slots -3..+3)
      if (!isInitialized) {
        offset = 3 * SPACING;
        isInitialized = true;
      }

      if (!prefersReducedMotion) {
        const targetFactor = isHoveredRef.current ? 0 : 1;
        currentSpeedFactor += (targetFactor - currentSpeedFactor) * Math.min(1, dt * 0.008);
        offset = (offset + dt * BASE_SPEED * currentSpeedFactor) % LOOP_WIDTH;
      }

      for (let i = 0; i < TOTAL_CARDS; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let x = i * SPACING - offset;
        while (x < -HALF_LOOP) x += LOOP_WIDTH;
        while (x > HALF_LOOP) x -= LOOP_WIDTH;

        const u = x / MAX_X;
        const absU = Math.abs(u);
        const sign = u >= 0 ? -1 : 1;

        // Completely hidden once outside the fade envelope so wrapping is never visible
        if (absU >= 1.32) {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          continue;
        }

        // Smooth C-infinity curve matching the original 7-card 3D arc
        let rotMag: number;
        let scale: number;
        if (absU <= 1.0) {
          rotMag = 45 * absU + 15 * Math.pow(absU, 5);
          scale = 0.89 + 0.21 * Math.pow(absU, 3);
        } else {
          const over = (absU - 1.0) / 0.30;
          rotMag = 60 + over * 22;
          scale = 1.10 - smoothstep(over) * 0.14;
        }

        // Keep all 7 cards in [-MAX_X, +MAX_X] 100% opaque and crisp; fade smoothly outside
        const opacity = absU <= 1.02 ? 1 : 1 - smoothstep((absU - 1.02) / 0.28);
        const zIndex = Math.max(1, Math.round(10 - Math.min(absU, 1.4) * 5));

        el.style.visibility = 'visible';
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) rotateY(${(sign * rotMag).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="bg-white pt-24 sm:pt-28 md:pt-32 text-center overflow-hidden">
      <div className="w-full">
        {/* ===================================================================== */}
        {/* DESKTOP VIEW: Smooth 60fps Continuous 3D Curved Conveyor Carousel     */}
        {/* Exact gap-4/gap-6 spacing, sharp rendering, zero cut marks or jumps   */}
        {/* ===================================================================== */}
        <div
          className="hidden sm:flex relative justify-center items-center h-[300px] md:h-[340px] w-full select-none"
          style={{ perspective: '1100px' }}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
        >
          {loopImages.map((img, idx) => {
            const initialStyle: React.CSSProperties =
              idx < 7
                ? initialDesktopStyles[idx]
                : { opacity: 0, visibility: 'hidden', transform: 'translate3d(1500px, 0, 0)' };

            return (
              <div
                key={idx}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="absolute w-40 h-64 md:w-48 md:h-72 rounded-xl overflow-hidden shadow-xl bg-neutral-100 cursor-pointer"
                style={{
                  ...initialStyle,
                  backfaceVisibility: 'hidden',
                }}
              >
                <img
                  src={img}
                  alt={`IRONLUNG gallery ${(idx % heroBannerImages.length) + 1}`}
                  className="w-full h-full object-cover select-none pointer-events-none"
                  loading="eager"
                  decoding="sync"
                  draggable={false}
                />
              </div>
            );
          })}
        </div>

        {/* ===================================================================== */}
        {/* MOBILE VIEW: Seamless Infinite Horizontal Marquee Loop                */}
        {/* Includes matching gap-4 between tracks so the loop seam is invisible  */}
        {/* ===================================================================== */}
        <div className="flex sm:hidden gap-4 overflow-hidden py-4 select-none">
          <div
            className="flex gap-4 animate-marquee shrink-0 will-change-transform"
            style={{ '--gap': '1rem' } as React.CSSProperties}
          >
            {heroBannerImages.map((img, idx) => (
              <div key={`m1-${idx}`} className="flex-none w-40 h-60 shrink-0 rounded-xl overflow-hidden shadow-md bg-neutral-100">
                <img
                  src={img}
                  alt={`IRONLUNG gallery ${idx + 1}`}
                  className="w-full h-full object-cover pointer-events-none"
                  loading="eager"
                  decoding="sync"
                />
              </div>
            ))}
          </div>
          <div
            className="flex gap-4 animate-marquee shrink-0 will-change-transform"
            style={{ '--gap': '1rem' } as React.CSSProperties}
            aria-hidden="true"
          >
            {heroBannerImages.map((img, idx) => (
              <div key={`m2-${idx}`} className="flex-none w-40 h-60 shrink-0 rounded-xl overflow-hidden shadow-md bg-neutral-100">
                <img
                  src={img}
                  alt={`IRONLUNG gallery ${idx + 1}`}
                  className="w-full h-full object-cover pointer-events-none"
                  loading="eager"
                  decoding="sync"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Paragraph below gallery — kept 100% exact and unchanged */}
      <p className="mt-10 sm:mt-12 text-base sm:text-xl text-neutral-600 font-normal max-w-4xl mx-auto px-4 leading-relaxed">
        At IRONLUNG, we believe better breathing leads to better performance. Our respiratory muscle training technology helps you train your breathing muscles with controlled resistance, so you can build breathing strength, improve endurance, and push your limits.
      </p>
    </div>
  );
};

export default AboutHero;
