import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { PopcornText } from '../../ui/PopcornText';
import type { AnimationOptions } from 'framer-motion';

// Global single-play lifecycle guard:
// Ensures the tagline text animation plays STRICTLY ONCE at the moment
// the 3D model moves and the text appears, and never again while zooming or scrolling.
let hasDashboardTextAnimatedGlobal = false;

const POPCORN_SPRING_TRANSITION: AnimationOptions = {
  type: 'spring',
  stiffness: 210,
  damping: 18,
  mass: 1.05,
};

interface DashboardSectionOverlayProps {
  scrollProgress: number; // 0.0 to 1.0
  onExploreDashboard?: () => void;
  onOpenVideo?: () => void;
  onNavigateToPortal?: () => void;
  onNavigateToCompanion?: () => void;
  onContactUs?: () => void;
}

const TOP_WORDS = [
  { text: 'YOUR', color: '#ff6900' },
  { text: 'DASHBOARD', color: '#000000' },
];

const BOTTOM_WORDS = [
  { text: 'AWAITS', color: '#ff6900' },
];

const DESKTOP_FONT: React.CSSProperties = {
  fontFamily: "'Poppins', sans-serif",
  fontWeight: 800,
  fontSize: 'clamp(48px, 7.5vw, 108px)',
  lineHeight: '1.12em',
  letterSpacing: '-0.03em',
  textAlign: 'center',
};

// Custom SVG Icons matching the reference design
const GridDashboardIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-[52%] h-[52%]" stroke="#ff6900" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="3.5" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
  </svg>
);

const BarChartScoreIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-[52%] h-[52%]" stroke="#ff6900" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="13" width="3.8" height="7" rx="1" />
    <rect x="10.1" y="9" width="3.8" height="11" rx="1" />
    <rect x="16.2" y="4" width="3.8" height="16" rx="1" />
  </svg>
);

const LungsHealthIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-[54%] h-[54%]" stroke="#ff6900" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v7" />
    <path d="M12 8c-1.8 0-3.2 1.2-3.8 2.5" />
    <path d="M12 8c1.8 0 3.2 1.2 3.8 2.5" />
    <path d="M9.2 5.5C6.2 5.5 3.5 8.8 3.5 14c0 3.2 1.6 5.5 3.8 5.5 1.8 0 3.2-1.2 3.2-3.2V9.5c0-2.2-.5-4-1.3-4z" />
    <path d="M14.8 5.5c3 0 5.7 3.3 5.7 8.5 0 3.2-1.6 5.5-3.8 5.5-1.8 0-3.2-1.2-3.2-3.2V9.5c0-2.2.5-4 1.3-4z" />
  </svg>
);

const CalendarSessionIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-[52%] h-[52%]" stroke="#ff6900" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <line x1="8" y1="2.8" x2="8" y2="6.8" />
    <line x1="16" y1="2.8" x2="16" y2="6.8" />
    <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
    <circle cx="12.5" cy="13.5" r="1.1" fill="#ff6900" stroke="none" />
    <circle cx="16.2" cy="13.5" r="1.1" fill="#ff6900" stroke="none" />
    <rect x="6.8" y="15.6" width="4.5" height="2" rx="0.8" fill="#ff6900" stroke="none" />
  </svg>
);

const SolidBarChartIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="#ff6900" className="w-[52%] h-[52%]">
    <rect x="4" y="13" width="3.8" height="7" rx="1.2" />
    <rect x="10.1" y="9" width="3.8" height="11" rx="1.2" />
    <rect x="16.2" y="4" width="3.8" height="16" rx="1.2" />
  </svg>
);

const PdfReportIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-[52%] h-[52%]" stroke="#ff6900" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6.5 3h7.8L19 7.7V19a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    <path d="M14 3v4.8h4.8" />
    <path d="M11.5 10.5v4.2" />
    <path d="M11.5 14.7l-3 2.3" />
    <path d="M11.5 14.7l3.8.4" />
  </svg>
);

const SaveReportDownloadIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-[52%] h-[52%]" stroke="#ff6900" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6.5 3h7.8L19 7.7V19a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    <path d="M14 3v4.8h4.8" />
    <path d="M12 10.5v6" />
    <path d="M9.5 14.2L12 16.7l2.5-2.5" />
  </svg>
);

export const DashboardSectionOverlay: React.FC<DashboardSectionOverlayProps> = ({
  scrollProgress,
  onContactUs,
}) => {
  const [windowDimensions, setWindowDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1440,
    height: typeof window !== 'undefined' ? window.innerHeight : 900,
  });
  const mobileContentRef = useRef<HTMLDivElement>(null);
  const [mobileContentHeight, setMobileContentHeight] = useState<number>(0);

  useEffect(() => {
    let lastWidth = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const handleResize = () => {
      if (typeof window !== 'undefined' && window.innerWidth < 768 && Math.abs(window.innerWidth - lastWidth) < 20) {
        return;
      }
      lastWidth = window.innerWidth;
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isDesktop = windowDimensions.width >= 1024;
  const isMobile = windowDimensions.width < 768;

  // Measure unified mobile editorial height so panning between Stage 5 and Stage 7 fits any phone screen
  useEffect(() => {
    if (!isMobile || !mobileContentRef.current) return;
    const el = mobileContentRef.current;
    const updateHeight = () => setMobileContentHeight(el.scrollHeight);
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isMobile, windowDimensions.width, scrollProgress >= 0.84]);

  // Smooth vertical pan across the 1.5+ screen mobile editorial showcase (0.905 -> 0.978)
  const mobilePanT = Math.min(1, Math.max(0, (scrollProgress - 0.905) / 0.073));
  const mobilePanEase =
    mobilePanT <= 0 ? 0 : mobilePanT >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * mobilePanT);
  const maxMobilePan = Math.max(0, mobileContentHeight - windowDimensions.height + 64);
  const mobilePanY = -mobilePanEase * maxMobilePan;



  // ---------------------------------------------------------------------------
  // 1. Physical Airplane-Style Sweep Reveal Architecture (0.855 - 0.925)
  // ---------------------------------------------------------------------------
  const sweepT = Math.min(1, Math.max(0, (scrollProgress - 0.855) / 0.070));
  const sweepEase = sweepT * sweepT * (3 - 2 * sweepT);
  const modelCenterPct = 15.5 + sweepEase * 104.5;
  const revealPct = Math.min(116, Math.max(0, modelCenterPct + 2));

  // Mobile elevation reveal (0.850 - 0.885): hands off smoothly from About Us
  const mobileProgress = Math.min(1, Math.max(0, (scrollProgress - 0.850) / 0.035));
  const mobileEase = 0.5 - 0.5 * Math.cos(Math.PI * mobileProgress);

  // Mask gradient for desktop sweep
  const feather = 18;
  const fadeStart = Math.max(0, revealPct - feather);
  const fadeMid1 = Math.max(0, revealPct - feather * 0.60);
  const fadeMid2 = Math.max(0, revealPct - feather * 0.25);
  const fadeEnd = Math.min(100, revealPct);

  const maskGradient =
    revealPct >= 99.5 || !isDesktop
      ? undefined
      : `linear-gradient(to right, #000 0%, #000 ${fadeStart}%, rgba(0, 0, 0, 0.88) ${fadeMid1}%, rgba(0, 0, 0, 0.42) ${fadeMid2}%, rgba(0, 0, 0, 0.08) ${
          fadeMid2 + (fadeEnd - fadeMid2) * 0.7
        }%, transparent ${fadeEnd}%, transparent 100%)`;

  // ---------------------------------------------------------------------------
  // 2. Text Popcorn Animation on 3D Model Exit & Subsequent Scroll Separation
  // ---------------------------------------------------------------------------
  const isModelExitRight = isMobile ? scrollProgress >= 0.875 : scrollProgress >= 0.912;
  const isTextActive = isModelExitRight;
  const isInteractive = isMobile ? scrollProgress >= 0.875 : scrollProgress >= 0.912;

  // Separation progress:
  // Desktop: 0.928 -> 0.948 (smooth separation to reveal Desktop Web Portal)
  // Mobile: 0.926 -> 0.952 (extended reading dwell zone 0.890 -> 0.926, split starts at 0.926 with span 0.026)
  const splitStart = isMobile ? 0.926 : 0.928;
  const splitSpan = isMobile ? 0.026 : 0.020;
  const splitT = Math.min(1, Math.max(0, (scrollProgress - splitStart) / splitSpan));
  // Smooth sinusoidal ease: zero jerk at beginning and end, silky smooth motion
  const splitEase =
    splitT <= 0 ? 0 : splitT >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * splitT);

  // Distance required to guarantee complete off-screen exit beyond viewport edges
  const exitTravelDistance = windowDimensions.height * 0.52 + 180;
  const topExitOffset = splitEase * exitTravelDistance;
  const bottomExitOffset = splitEase * exitTravelDistance;
  const textOpacity = splitEase < 0.70 ? 1 : Math.max(0, 1 - (splitEase - 0.70) / 0.30);

  // Desktop zoom-in scale: zooms in from 0.82 (or 0.90 on mobile) up to 1.00
  const baseDesktopScale = (isMobile ? 0.90 : 0.82) + (isMobile ? 0.10 : 0.18) * splitEase;

  // Pointers activation: triggers once the desktop screen has settled into place
  const arePointersActive = isMobile ? scrollProgress >= 0.948 : scrollProgress >= 0.946;

  // ---------------------------------------------------------------------------
  // 3. Desktop Zoom-Out Fade & Phone Slide-Up Transition
  // Desktop: 0.970 -> 0.988
  // Mobile: 0.960 -> 0.984 (firm rest window from 0.938 to 0.960 for Desktop Web Portal)
  // ---------------------------------------------------------------------------
  const phoneStart = isMobile ? 0.960 : 0.970;
  const phoneSpan = isMobile ? 0.024 : 0.018;
  const phoneT = Math.min(1, Math.max(0, (scrollProgress - phoneStart) / phoneSpan));
  const phoneEase =
    phoneT <= 0 ? 0 : phoneT >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * phoneT);

  // Desktop scales subtly (1.00 -> 0.86 on desktop, 1.00 -> 0.93 on mobile) and fades out smoothly (1.0 -> 0.0)
  const desktopScale = baseDesktopScale * (1 - (isMobile ? 0.07 : 0.14) * phoneEase);
  // Delay desktop portal entrance on mobile until dashboard text has started clearing center (splitEase >= 0.35)
  const desktopFadeIn = isMobile
    ? (splitEase < 0.35 ? 0 : (splitEase - 0.35) / 0.65)
    : splitEase;
  const desktopOpacity = desktopFadeIn * (1 - phoneEase);

  // Phone slides up from the bottom edge to the center (translateY: +travel -> 0px)
  const phoneTravelDistance = windowDimensions.height * (isMobile ? 0.74 : 0.84) + 60;
  const phoneTranslateY = (1 - phoneEase) * phoneTravelDistance;
  const phoneOpacity = phoneEase;
  const phoneScale = 0.95 + 0.05 * phoneEase;

  // Phone pointers activation: triggers once the phone mockup settles into the center
  const arePhonePointersActive = isMobile ? scrollProgress >= 0.980 : scrollProgress >= 0.985;

  // Reset only if user navigates all the way back to the very top Hero section (< 0.15)
  if (scrollProgress < 0.15) {
    hasDashboardTextAnimatedGlobal = false;
  }

  // Once the 3D model moves out to the right and text appears, mark the global flag as true so it never re-animates
  useEffect(() => {
    if (isModelExitRight && !hasDashboardTextAnimatedGlobal) {
      hasDashboardTextAnimatedGlobal = true;
    }
  }, [isModelExitRight]);

  if (scrollProgress < 0.84) {
    return null;
  }

  return (
    <div
      className={`absolute inset-0 w-full h-full overflow-hidden ${
        isInteractive ? 'z-[30]' : 'z-[15]'
      }`}
      style={{
        backgroundColor: '#FAF7F2',
        backgroundImage:
          'radial-gradient(ellipse at 85% 20%, rgba(255, 255, 255, 0.75) 0%, rgba(250, 247, 242, 0) 70%), radial-gradient(ellipse at 18% 65%, rgba(255, 255, 255, 0.55) 0%, rgba(250, 247, 242, 0) 65%), radial-gradient(ellipse at center, rgba(255, 105, 0, 0.06) 0%, rgba(250, 247, 242, 0) 60%)',
        maskImage: maskGradient,
        WebkitMaskImage: maskGradient,
        opacity: isDesktop ? 1.0 : mobileEase,
        transform: isDesktop ? undefined : `translateY(${(1 - mobileEase) * 20}px)`,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      {/* Soft Atmospheric Cloudy Mist along the leading transition edge (Desktop sweep) */}
      {isDesktop && revealPct > 5 && revealPct < 105 && (
        <div
          className="absolute top-0 bottom-0 pointer-events-none z-30"
          style={{
            left: `${fadeMid1}%`,
            width: '240px',
            transform: 'translateX(-50%)',
            background:
              'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.48) 0%, rgba(254, 251, 247, 0.22) 50%, transparent 80%)',
            filter: 'blur(24px)',
          }}
        />
      )}

      {/* Top Header Soft Gradient Fade beneath Navbar */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FAF7F2]/95 via-[#FAF7F2]/50 to-transparent pointer-events-none z-[10]" />

      {isMobile ? (
        /* =================================================================== */
        /* MOBILE VIEW (< 768px): Unified 1.5+ Screen Editorial Showcase       */
        /* Combines Heading + Desktop Monitor + Info/Contact + Phone + Photo   */
        /* =================================================================== */
        <div
          ref={mobileContentRef}
          className="absolute inset-x-0 top-0 pt-[66px] px-5 pb-12 flex flex-col items-center will-change-transform"
          style={{
            transform: `translate3d(0, ${mobilePanY.toFixed(1)}px, 0)`,
          }}
        >
          {/* 1. Heading: YOUR DASHBOARD AWAITS */}
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            animate={isTextActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[360px] text-center select-none mt-1"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(36px, 11vw, 50px)',
              lineHeight: 1.03,
              letterSpacing: '-0.03em',
            }}
          >
            <span className="block text-[#ff6900]">YOUR</span>
            <span className="block text-[#0A1118]">DASHBOARD</span>
            <span className="block text-[#ff6900]">AWAITS</span>
          </motion.h2>

          {/* 2. Desktop Dashboard Monitor rising up from below */}
          <motion.div
            initial={{ opacity: 0, y: 56, scale: 0.96 }}
            animate={
              isTextActive
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 56, scale: 0.96 }
            }
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[330px] mt-5 flex items-center justify-center"
          >
            <img
              src="/images/dashboard/desktop-mockup.png"
              alt="Iron Lung User Dashboard Desktop Mockup"
              className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.14)]"
            />
          </motion.div>

          {/* 3. Divider + 2-Line Editorial Label + Contact Us Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isTextActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[360px] border-t border-slate-300/80 mt-5 pt-4 flex items-center justify-between gap-4"
          >
            <div className="text-[11px] xs:text-xs font-semibold uppercase tracking-[0.08em] text-[#0A1118] leading-[1.45] text-left">
              REAL-TIME LUNG
              <br />
              METRICS &amp; REPORTS
            </div>
            <button
              type="button"
              onClick={() => onContactUs?.()}
              className="px-5 py-2.5 rounded-md bg-[#ff6900] hover:bg-[#ff7a1a] active:scale-[0.98] text-white text-xs font-bold uppercase tracking-[0.08em] shadow-[0_6px_18px_rgba(255,105,0,0.28)] transition-all shrink-0 cursor-pointer"
            >
              CONTACT US
            </button>
          </motion.div>

          {/* 4. Continuation: Overlapping Athlete Photo + Phone Mockup */}
          <div className="w-full max-w-[360px] mt-8 relative">
            {/* Right: Dark-framed Athlete on IronLung Device */}
            <div className="w-[74%] ml-auto aspect-[16/10] rounded-lg overflow-hidden shadow-[0_12px_28px_rgba(10,17,24,0.18)] bg-[#0A1118]">
              <img
                src="/images/about/about-hero-man.jpg"
                alt="Athlete training with IronLung"
                className="w-full h-full object-cover object-top select-none pointer-events-none"
              />
            </div>

            {/* Left Foreground: Overlapping Phone Session Report Mockup */}
            <div className="w-[44%] -mt-20 relative z-10">
              <img
                src="/images/dashboard/phone-mockup.png"
                alt="Iron Lung Mobile App Session Report Mockup"
                className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_16px_30px_rgba(0,0,0,0.22)]"
              />
            </div>

            {/* Bottom Bold Statement */}
            <p
              className="mt-5 text-left text-[17px] xs:text-[19px] font-bold uppercase tracking-[-0.015em] leading-[1.28] text-[#0A1118]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              TRACK EVERY BREATH, MONITOR YOUR LUNG SCORE, AND TRAIN SMARTER EVERY SINGLE DAY.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* ===================================================================== */}
          {/* LAYER 1: POPCORN TEXT (Plays ONCE on entry, then glides off-screen)   */}
          {/* ===================================================================== */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20 px-4 sm:px-8"
        style={{
          display:
            (isMobile ? (splitEase < 0.35 && textOpacity > 0.005) : (textOpacity > 0.005)) && isModelExitRight
              ? 'flex'
              : 'none',
        }}
      >
        {isMobile ? (
          /* ================================================================= */
          /* MOBILE VIEW (< 768px): Clean, bold brand typography & lightweight GPU fade */
          /* ================================================================= */
          <div
            className="w-full flex flex-col items-center justify-center text-center px-4 will-change-transform select-none"
            style={{
              opacity: textOpacity * Math.max(0, 1 - splitEase * 2.8),
              transform: `translateY(${(1 - mobileEase) * 16}px)`,
            }}
          >
            {/* Top Line: "YOUR DASHBOARD" -> upward drift on exit */}
            <div
              className="will-change-transform"
              style={{
                transform: `translateY(-${splitEase * (windowDimensions.height * 0.45 + 140)}px)`,
              }}
            >
              <h2
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(50px, 13.8vw, 76px)',
                  lineHeight: '1.02',
                  letterSpacing: '-0.035em',
                  textAlign: 'center',
                }}
              >
                <span className="text-[#FF6900] block">YOUR</span>
                <span className="text-[#0A1118] block mt-0.5 xs:mt-1">DASHBOARD</span>
              </h2>
            </div>

            {/* Bottom Line: "AWAITS" -> downward drift on exit */}
            <div
              className="will-change-transform mt-0.5 xs:mt-1"
              style={{
                transform: `translateY(${splitEase * (windowDimensions.height * 0.45 + 140)}px)`,
              }}
            >
              <h2
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(50px, 13.8vw, 76px)',
                  lineHeight: '1.02',
                  letterSpacing: '-0.035em',
                  textAlign: 'center',
                }}
              >
                <span className="text-[#FF6900] block">AWAITS</span>
              </h2>
            </div>
          </div>
        ) : (
          /* ================================================================= */
          /* DESKTOP VIEW (>= 768px): 100% UNCHANGED ORIGINAL POPCORN TEXT     */
          /* ================================================================= */
          <>
            {/* Top Split Group: "YOUR DASHBOARD" -> moves up and out of view */}
            <div
              className="w-full flex flex-col items-center justify-center will-change-transform"
              style={{
                transform: `translateY(-${topExitOffset}px)`,
                opacity: textOpacity,
              }}
            >
              <div className="w-full max-w-6xl mx-auto flex items-center justify-center">
                <PopcornText
                  wordsConfig={TOP_WORDS}
                  font={DESKTOP_FONT}
                  startY={30}
                  startScale={0}
                  startOpacity={0}
                  rotationRange={20}
                  stagger={0.055}
                  transition={POPCORN_SPRING_TRANSITION}
                  charIndexOffset={0}
                  totalCharsOverall={19}
                  isActive={isTextActive}
                  hasAppearedAlready={hasDashboardTextAnimatedGlobal}
                  onAnimationComplete={() => {
                    hasDashboardTextAnimatedGlobal = true;
                  }}
                />
              </div>
            </div>

            {/* Bottom Split Group: "AWAITS" -> moves down and out of view */}
            <div
              className="w-full flex flex-col items-center justify-center will-change-transform mt-1 sm:mt-4 md:mt-6"
              style={{
                transform: `translateY(${bottomExitOffset}px)`,
                opacity: textOpacity,
              }}
            >
              <div className="w-full max-w-6xl mx-auto flex items-center justify-center">
                <PopcornText
                  wordsConfig={BOTTOM_WORDS}
                  font={DESKTOP_FONT}
                  startY={30}
                  startScale={0}
                  startOpacity={0}
                  rotationRange={20}
                  stagger={0.055}
                  transition={POPCORN_SPRING_TRANSITION}
                  charIndexOffset={13}
                  totalCharsOverall={19}
                  isActive={isTextActive}
                  hasAppearedAlready={hasDashboardTextAnimatedGlobal}
                  onAnimationComplete={() => {
                    hasDashboardTextAnimatedGlobal = true;
                  }}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* ===================================================================== */}
      {/* LAYER 2: DESKTOP DASHBOARD MOCKUP + ANIMATED CALLOUT POINTERS         */}
      {/* ===================================================================== */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 px-3 sm:px-6 md:px-10 pt-[56px] sm:pt-16 md:pt-20 pb-2 sm:pb-4"
        style={{
          opacity: desktopOpacity,
          pointerEvents: splitEase >= 0.85 && phoneT < 0.2 ? 'auto' : 'none',
        }}
      >
        {/* ================================================================= */}
        {/* MOBILE PORTRAIT LAYOUT FOR DESKTOP DASHBOARD VIEW (< 768px)       */}
        {/* REDESIGNED MATCHING REFERENCE DESIGN WITH LIGHTWEIGHT ANIMATION   */}
        {/* ================================================================= */}
        <div
          className="flex md:hidden flex-col justify-between items-center w-full max-w-[420px] h-full mx-auto will-change-transform pt-1 pb-3 px-2 relative pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          {/* TOP SECTION: Top 2 Callout Cards (Personalised Dashboard & Real-Time Lung Metrics) */}
          <div className="w-full shrink-0 z-20">
            <div className="grid grid-cols-2 gap-2 xs:gap-2.5 w-full">
              {/* Card 1: PERSONALISED DASHBOARD */}
              <div className="rounded-2xl bg-white/95 border border-[#ff6900]/20 py-2.5 px-2 xs:py-3 xs:px-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-center justify-center text-center">
                <div className="w-8 h-8 xs:w-9 xs:h-9 rounded-xl bg-[#FFF1E8] flex items-center justify-center shrink-0 mb-1.5">
                  <GridDashboardIcon />
                </div>
                <h4 className="text-[#0A1118] font-bold text-[10px] xs:text-[11px] uppercase tracking-[0.02em] leading-[1.2] text-center">
                  PERSONALISED
                  <br />
                  <span className="text-[#ff6900]">DASHBOARD</span>
                </h4>
                <div className="w-5 h-[2px] bg-[#ff6900] mt-1.5 rounded-full" />
              </div>

              {/* Card 2: REAL-TIME LUNG HEALTH METRICS */}
              <div className="rounded-2xl bg-white/95 border border-[#ff6900]/20 py-2.5 px-2 xs:py-3 xs:px-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-center justify-center text-center">
                <div className="w-8 h-8 xs:w-9 xs:h-9 rounded-xl bg-[#FFF1E8] flex items-center justify-center shrink-0 mb-1.5">
                  <LungsHealthIcon />
                </div>
                <h4 className="text-[#0A1118] font-bold text-[10px] xs:text-[11px] uppercase tracking-[0.02em] leading-[1.2] text-center">
                  REAL-TIME
                  <br />
                  <span className="text-[#ff6900]">LUNG HEALTH METRICS</span>
                </h4>
                <div className="w-5 h-[2px] bg-[#ff6900] mt-1.5 rounded-full" />
              </div>
            </div>
          </div>

          {/* CENTER SECTION: Desktop Monitor Mockup */}
          <div className="flex-1 w-full min-h-[190px] max-h-[380px] relative flex items-center justify-center my-auto shrink min-w-0">
            {/* Soft Warm Radial Backdrop (NO GPU blur filter) */}
            <div
              className="absolute inset-x-[6%] inset-y-[6%] rounded-full pointer-events-none -z-10"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255, 105, 0, 0.18) 0%, rgba(255, 105, 0, 0.05) 52%, transparent 72%)',
              }}
            />

            {/* Monitor Mockup Wrapper */}
            <div className="relative z-10 w-[94%] max-w-[350px] aspect-[360/240] flex items-center justify-center">
              <img
                src="/images/dashboard/desktop-mockup.png"
                alt="Iron Lung User Dashboard Desktop Mockup"
                className="w-full h-full object-contain block select-none pointer-events-none drop-shadow-[0_12px_28px_rgba(0,0,0,0.14)] drop-shadow-[0_4px_12px_rgba(255,105,0,0.08)]"
              />
            </div>
          </div>

          {/* BOTTOM SECTION: Bottom 2 Callout Cards (Track Your Lung Score & Train At Your Own Pace) */}
          <div className="w-full shrink-0 z-20 pb-1">
            <div className="grid grid-cols-2 gap-2 xs:gap-2.5 w-full">
              {/* Card 3: TRACK YOUR LUNG SCORE */}
              <div className="rounded-2xl bg-white/95 border border-[#ff6900]/20 py-2.5 px-2 xs:py-3 xs:px-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-center justify-center text-center">
                <div className="w-8 h-8 xs:w-9 xs:h-9 rounded-xl bg-[#FFF1E8] flex items-center justify-center shrink-0 mb-1.5">
                  <BarChartScoreIcon />
                </div>
                <h4 className="text-[#0A1118] font-bold text-[10px] xs:text-[11px] uppercase tracking-[0.02em] leading-[1.2] text-center">
                  TRACK YOUR
                  <br />
                  <span className="text-[#ff6900]">LUNG SCORE</span>
                </h4>
                <div className="w-5 h-[2px] bg-[#ff6900] mt-1.5 rounded-full" />
              </div>

              {/* Card 4: TRAIN AT YOUR OWN PACE */}
              <div className="rounded-2xl bg-white/95 border border-[#ff6900]/20 py-2.5 px-2 xs:py-3 xs:px-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-center justify-center text-center">
                <div className="w-8 h-8 xs:w-9 xs:h-9 rounded-xl bg-[#FFF1E8] flex items-center justify-center shrink-0 mb-1.5">
                  <BarChartScoreIcon />
                </div>
                <h4 className="text-[#0A1118] font-bold text-[10px] xs:text-[11px] uppercase tracking-[0.02em] leading-[1.2] text-center">
                  TRAIN AT
                  <br />
                  <span className="text-[#ff6900]">YOUR OWN PACE</span>
                </h4>
                <div className="w-5 h-[2px] bg-[#ff6900] mt-1.5 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* DESKTOP & TABLET LANDSCAPE STAGE (>= 768px — 100% UNCHANGED)      */}
        {/* ================================================================= */}
        <div
          className="hidden md:flex relative items-center justify-center will-change-transform mx-auto"
          style={{
            width: 'min(95vw, 1380px, calc((100vh - 6.5rem) * 1024 / 484))',
            aspectRatio: '1024 / 484',
            containerType: 'inline-size',
            transform: `scale(${desktopScale})`,
          }}
        >
          {/* Ambient Warm Theme-Orange Backlight Glow behind Monitor */}
          <div
            className="absolute left-[22%] right-[22%] top-[10%] bottom-[10%] rounded-[3rem] pointer-events-none -z-10"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255, 105, 0, 0.26) 0%, rgba(255, 105, 0, 0.09) 52%, transparent 74%)',
              filter: 'blur(40px)',
              opacity: desktopOpacity,
            }}
          />

          {/* Centered Desktop Monitor Mockup locked to reference stage coordinates */}
          <div
            className="absolute"
            style={{
              left: '23.15%',
              top: '9.8%',
              width: '52.8%',
              height: '84.8%',
            }}
          >
            <img
              src="/images/dashboard/desktop-mockup.png"
              alt="Iron Lung User Dashboard Desktop Mockup"
              className="w-full h-full object-contain block select-none pointer-events-none"
              style={{
                filter:
                  'drop-shadow(0 26px 44px rgba(0, 0, 0, 0.15)) drop-shadow(0 8px 18px rgba(255, 105, 0, 0.10))',
              }}
            />
          </div>

          {/* ================================================================= */}
          {/* SVG POINTER LINES & PULSING TARGET DOTS (viewBox 0 0 1024 484)    */}
          {/* ================================================================= */}
          <svg
            viewBox="0 0 1024 484"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
          >
            {/* 1. Top-Left Pointer Line: extends all the way to the left edge of the heading (x=79) */}
            <motion.path
              d="M 328 146 L 238 146 L 205 117 L 79 117"
              fill="none"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            />

            {/* 2. Bottom-Left Pointer Line: extends all the way to the left edge of the heading (x=79) */}
            <motion.path
              d="M 306 313 L 252 313 L 238 301 L 79 301"
              fill="none"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
            />

            {/* 3. Top-Right Pointer Line: (682, 165) -> (756, 165) -> (804, 117) -> (858, 117) */}
            <motion.path
              d="M 682 165 L 756 165 L 804 117 L 858 117"
              fill="none"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, delay: 0.13, ease: 'easeOut' }}
            />
            {/* Top-Right Title Short Accent Line directly underneath heading (x=871..916, y=117) */}
            <motion.line
              x1="871"
              y1="117"
              x2="916"
              y2="117"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.35, delay: 0.38, ease: 'easeOut' }}
            />

            {/* 4. Bottom-Right Pointer Line: (736, 276) -> (768, 276) -> (807, 301) -> (858, 301) */}
            <motion.path
              d="M 736 276 L 768 276 L 807 301 L 858 301"
              fill="none"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, delay: 0.23, ease: 'easeOut' }}
            />
            {/* Bottom-Right Title Short Accent Line directly underneath heading (x=871..916, y=301) */}
            <motion.line
              x1="871"
              y1="301"
              x2="916"
              y2="301"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.35, delay: 0.46, ease: 'easeOut' }}
            />

            {/* Target Dots with Sonar Pulse Rings */}
            {[
              { cx: 328, cy: 146, delay: 0.02 },
              { cx: 306, cy: 313, delay: 0.12 },
              { cx: 682, cy: 165, delay: 0.07 },
              { cx: 736, cy: 276, delay: 0.17 },
            ].map((dot, idx) => (
              <g key={idx}>
                {/* Radiating Sonar Pulse Ring */}
                {arePointersActive && (
                  <circle cx={dot.cx} cy={dot.cy} r="4.5" fill="none" stroke="#ff6900" strokeWidth="1.15" opacity="0.7">
                    <animate attributeName="r" values="4.5; 11.5; 11.5" keyTimes="0; 0.7; 1" dur="1.8s" begin={`${dot.delay + 0.3}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.7; 0; 0" keyTimes="0; 0.7; 1" dur="1.8s" begin={`${dot.delay + 0.3}s`} repeatCount="indefinite" />
                  </circle>
                )}
                {/* Outer Orange Ring + White Core */}
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={
                    arePointersActive
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0, opacity: 0 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 16,
                    delay: dot.delay,
                  }}
                  style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
                >
                  <circle cx={dot.cx} cy={dot.cy} r="4.3" fill="#ff6900" />
                  <circle cx={dot.cx} cy={dot.cy} r="1.7" fill="#FFFFFF" />
                </motion.g>
              </g>
            ))}
          </svg>

          {/* ================================================================= */}
          {/* 4 ANIMATED CALLOUT BLOCKS (Locked to 1024x484 percentage coords)  */}
          {/* ================================================================= */}

          {/* 1. TOP-LEFT: PERSONALISED DASHBOARD */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '3.45%',
              top: '15.8%',
              width: '19.531%',
            }}
            initial={{ opacity: 0, x: -16, y: 6 }}
            animate={
              arePointersActive
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: -16, y: 6 }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: 0.22,
            }}
          >
            <div className="flex items-center gap-[6.0%]">
              <div className="w-[15.5%] aspect-square rounded-[22%] bg-[#F7E8DE] flex items-center justify-center shrink-0 shadow-sm">
                <GridDashboardIcon />
              </div>
              <div className="flex-1 min-w-0 flex items-center">
                <h4
                  className="text-[#ff6900] font-bold uppercase tracking-[0.02em] leading-[1.18] whitespace-nowrap"
                  style={{ fontSize: '1.18cqw' }}
                >
                  PERSONALISED
                  <br />
                  DASHBOARD
                </h4>
              </div>
            </div>
          </motion.div>

          {/* 2. BOTTOM-LEFT: TRACK YOUR LUNG SCORE */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '3.45%',
              top: '53.8%',
              width: '19.531%',
            }}
            initial={{ opacity: 0, x: -16, y: 6 }}
            animate={
              arePointersActive
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: -16, y: 6 }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: 0.32,
            }}
          >
            <div className="flex items-center gap-[6.0%]">
              <div className="w-[15.5%] aspect-square rounded-[22%] bg-[#F7E8DE] flex items-center justify-center shrink-0 shadow-sm">
                <BarChartScoreIcon />
              </div>
              <div className="flex-1 min-w-0 flex items-center">
                <h4
                  className="text-[#ff6900] font-bold uppercase tracking-[0.02em] leading-[1.18] whitespace-nowrap"
                  style={{ fontSize: '1.18cqw' }}
                >
                  TRACK YOUR
                  <br />
                  LUNG SCORE
                </h4>
              </div>
            </div>
          </motion.div>

          {/* 3. TOP-RIGHT: REAL-TIME LUNG HEALTH METRICS */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '80.75%',
              top: '15.8%',
              width: '19.531%',
            }}
            initial={{ opacity: 0, x: 16, y: 6 }}
            animate={
              arePointersActive
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: 16, y: 6 }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: 0.27,
            }}
          >
            <div className="flex items-center gap-[6.0%]">
              <div className="w-[15.5%] aspect-square rounded-[22%] bg-[#F7E8DE] flex items-center justify-center shrink-0 shadow-sm">
                <LungsHealthIcon />
              </div>
              <div className="flex-1 min-w-0 flex items-center">
                <h4
                  className="text-[#ff6900] font-bold uppercase tracking-[0.02em] leading-[1.18] whitespace-nowrap"
                  style={{ fontSize: '1.18cqw' }}
                >
                  REAL-TIME
                  <br />
                  LUNG HEALTH METRICS
                </h4>
              </div>
            </div>
          </motion.div>

          {/* 4. BOTTOM-RIGHT: TRAIN AT YOUR OWN PACE */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '80.75%',
              top: '53.8%',
              width: '19.531%',
            }}
            initial={{ opacity: 0, x: 16, y: 6 }}
            animate={
              arePointersActive
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: 16, y: 6 }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: 0.37,
            }}
          >
            <div className="flex items-center gap-[6.0%]">
              <div className="w-[15.5%] aspect-square rounded-[22%] bg-[#F7E8DE] flex items-center justify-center shrink-0 shadow-sm">
                <BarChartScoreIcon />
              </div>
              <div className="flex-1 min-w-0 flex items-center">
                <h4
                  className="text-[#ff6900] font-bold uppercase tracking-[0.02em] leading-[1.18] whitespace-nowrap"
                  style={{ fontSize: '1.18cqw' }}
                >
                  TRAIN AT
                  <br />
                  YOUR OWN PACE
                </h4>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* LAYER 3: THE PHONE MOCKUP + ANIMATED CALLOUT POINTERS                 */}
      {/* (Slides up from bottom as Desktop zooms out, then animates pointers)  */}
      {/* ===================================================================== */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-[15] px-3 sm:px-6 md:px-10 pt-[58px] sm:pt-16 md:pt-20 pb-2 sm:pb-4"
        style={{
          opacity: phoneOpacity,
          pointerEvents: phoneEase >= 0.85 ? 'auto' : 'none',
        }}
      >
        {/* ================================================================= */}
        {/* MOBILE PORTRAIT LAYOUT FOR PHONE COMPANION APP VIEW (< 768px)     */}
        {/* REDESIGNED MATCHING REFERENCE DESIGN WITH LIGHTWEIGHT ANIMATION   */}
        {/* ================================================================= */}
        <div
          className="flex md:hidden flex-col justify-between items-center w-full max-w-[420px] h-full mx-auto will-change-transform pt-1 pb-3 px-2 relative pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          style={{
            transform: `translateY(${(1 - phoneEase) * 20}px)`,
          }}
        >
          {/* TOP SECTION: Top 2 Callout Cards (Session Details & Training Performance) */}
          <div className="w-full shrink-0 z-20">
            <div className="grid grid-cols-2 gap-2 xs:gap-2.5 w-full">
              {/* Card 1: SESSION DETAILS */}
              <div className="rounded-2xl bg-white/95 border border-[#ff6900]/20 p-2.5 xs:p-3 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-start">
                <div className="w-7 h-7 xs:w-8 xs:h-8 rounded-xl bg-[#FFF1E8] flex items-center justify-center shrink-0 mb-1.5">
                  <CalendarSessionIcon />
                </div>
                <h4 className="text-[#0A1118] font-bold text-[9.5px] xs:text-[10.5px] uppercase tracking-[0.02em] leading-[1.2]">
                  SESSION DETAILS
                </h4>
                <div className="w-4 h-[2px] bg-[#ff6900] my-1 rounded-full" />
                <p className="text-[#5A6578] text-[8.5px] xs:text-[9.5px] leading-[1.3] font-normal">
                  View the date, time and status of your training session at a glance.
                </p>
              </div>

              {/* Card 2: TRAINING PERFORMANCE */}
              <div className="rounded-2xl bg-white/95 border border-[#ff6900]/20 p-2.5 xs:p-3 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-start">
                <div className="w-7 h-7 xs:w-8 xs:h-8 rounded-xl bg-[#FFF1E8] flex items-center justify-center shrink-0 mb-1.5">
                  <SolidBarChartIcon />
                </div>
                <h4 className="text-[#0A1118] font-bold text-[9.5px] xs:text-[10.5px] uppercase tracking-[0.02em] leading-[1.2]">
                  TRAINING PERFORMANCE
                </h4>
                <div className="w-4 h-[2px] bg-[#ff6900] my-1 rounded-full" />
                <p className="text-[#5A6578] text-[8.5px] xs:text-[9.5px] leading-[1.3] font-normal">
                  Check your session duration, achieved volume and target completion in real time.
                </p>
              </div>
            </div>
          </div>

          {/* CENTER SECTION: Phone Mockup */}
          <div className="flex-1 w-full min-h-[190px] max-h-[340px] relative flex items-center justify-center my-auto shrink min-w-0">
            {/* Ambient Warm Radial Aura (NO GPU blur filter) */}
            <div
              className="absolute inset-x-[14%] inset-y-[10%] rounded-full pointer-events-none -z-10"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(255, 105, 0, 0.22) 0%, rgba(255, 105, 0, 0.06) 52%, transparent 72%)',
              }}
            />

            {/* Decorative Subtle Concentric Ring */}
            <div className="absolute w-[220px] h-[220px] rounded-full border border-[#ff6900]/15 pointer-events-none -z-10 flex items-center justify-center">
              <div className="w-[170px] h-[170px] rounded-full border border-dashed border-[#ff6900]/10" />
            </div>

            {/* Centered Phone Mockup */}
            <div className="relative z-10 h-full max-h-[96%] aspect-[9/18.8] flex items-center justify-center">
              <img
                src="/images/dashboard/phone-mockup.png"
                alt="Iron Lung Mobile App Session Report Mockup"
                className="w-full h-full object-contain block select-none pointer-events-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.16)] drop-shadow-[0_4px_12px_rgba(255,105,0,0.10)]"
              />
            </div>
          </div>

          {/* BOTTOM SECTION: Bottom 2 Callout Cards (Visual Breathing Feedback & Save Your Progress) */}
          <div className="w-full shrink-0 z-20 pb-1">
            <div className="grid grid-cols-2 gap-2 xs:gap-2.5 w-full">
              {/* Card 3: VISUAL BREATHING FEEDBACK */}
              <div className="rounded-2xl bg-white/95 border border-[#ff6900]/20 p-2.5 xs:p-3 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-start">
                <div className="w-7 h-7 xs:w-8 xs:h-8 rounded-xl bg-[#FFF1E8] flex items-center justify-center shrink-0 mb-1.5">
                  <LungsHealthIcon />
                </div>
                <h4 className="text-[#0A1118] font-bold text-[9.5px] xs:text-[10.5px] uppercase tracking-[0.02em] leading-[1.2]">
                  VISUAL BREATHING FEEDBACK
                </h4>
                <div className="w-4 h-[2px] bg-[#ff6900] my-1 rounded-full" />
                <p className="text-[#5A6578] text-[8.5px] xs:text-[9.5px] leading-[1.3] font-normal">
                  See your lung capacity visualised and follow guided inhale and exhale sessions.
                </p>
              </div>

              {/* Card 4: SAVE YOUR PROGRESS */}
              <div className="rounded-2xl bg-white/95 border border-[#ff6900]/20 p-2.5 xs:p-3 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col items-start">
                <div className="w-7 h-7 xs:w-8 xs:h-8 rounded-xl bg-[#FFF1E8] flex items-center justify-center shrink-0 mb-1.5">
                  <SaveReportDownloadIcon />
                </div>
                <h4 className="text-[#0A1118] font-bold text-[9.5px] xs:text-[10.5px] uppercase tracking-[0.02em] leading-[1.2]">
                  SAVE YOUR PROGRESS
                </h4>
                <div className="w-4 h-[2px] bg-[#ff6900] my-1 rounded-full" />
                <p className="text-[#5A6578] text-[8.5px] xs:text-[9.5px] leading-[1.3] font-normal">
                  Download detailed session reports to track your improvement over time.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* DESKTOP & TABLET LANDSCAPE STAGE (>= 768px — 100% UNCHANGED)      */}
        {/* ================================================================= */}
        <div
          className="hidden md:flex relative items-center justify-center will-change-transform mx-auto"
          style={{
            width: 'min(95vw, 1380px, calc((100vh - 6.5rem) * 1024 / 485))',
            aspectRatio: '1024 / 485',
            containerType: 'inline-size',
            transform: `translateY(${phoneTranslateY}px) scale(${phoneScale})`,
          }}
        >
          {/* Ambient Warm Theme-Orange Backlight Glow behind Phone */}
          <div
            className="absolute left-[31%] right-[31%] top-[12%] bottom-[12%] rounded-full pointer-events-none -z-10"
            style={{
              background:
                'radial-gradient(circle at center, rgba(255, 105, 0, 0.30) 0%, rgba(255, 105, 0, 0.12) 48%, transparent 72%)',
              filter: 'blur(32px)',
              opacity: phoneEase,
            }}
          />

          {/* Warm Elliptical Floor Shadow/Glow beneath the Phone */}
          <div
            className="absolute left-[33%] right-[33%] bottom-[3.2%] h-[4.5%] rounded-full pointer-events-none -z-10"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255, 105, 0, 0.38) 0%, rgba(255, 105, 0, 0.14) 52%, transparent 78%)',
              filter: 'blur(10px)',
              opacity: phoneEase,
            }}
          />

          {/* Centered Phone Mockup locked to 1024x485 stage coordinates */}
          <div
            className="absolute z-10"
            style={{
              left: '39.65%',
              top: '3.92%',
              width: '20.70%',
              height: '89.69%',
            }}
          >
            <img
              src="/images/dashboard/phone-mockup.png"
              alt="Iron Lung Mobile App Session Report Mockup"
              className="w-full h-full object-contain block select-none pointer-events-none"
              style={{
                filter:
                  'drop-shadow(0 24px 38px rgba(0, 0, 0, 0.18)) drop-shadow(0 8px 18px rgba(255, 105, 0, 0.12))',
              }}
            />
          </div>

          {/* ================================================================= */}
          {/* SVG CONCENTRIC RINGS, POINTER LINES & TARGET DOTS (1024 x 485)    */}
          {/* ================================================================= */}
          <svg
            viewBox="0 0 1024 485"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
          >
            {/* Concentric Radar Rings behind Phone (centered at 512, 242) */}
            <motion.circle
              cx="512"
              cy="242"
              r="128"
              fill="none"
              stroke="rgba(255, 105, 0, 0.16)"
              strokeWidth="1"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.85, opacity: 0 }
              }
              transition={{ duration: 0.6, delay: 0.02, ease: 'easeOut' }}
              style={{ transformOrigin: '512px 242px' }}
            />
            <motion.circle
              cx="512"
              cy="242"
              r="158"
              fill="none"
              stroke="rgba(255, 105, 0, 0.12)"
              strokeWidth="1"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.85, opacity: 0 }
              }
              transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
              style={{ transformOrigin: '512px 242px' }}
            />
            <motion.circle
              cx="512"
              cy="242"
              r="186"
              fill="none"
              stroke="rgba(255, 105, 0, 0.22)"
              strokeWidth="1.1"
              strokeDasharray="4 5"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.88, opacity: 0 }
              }
              transition={{ duration: 0.7, delay: 0.14, ease: 'easeOut' }}
              style={{ transformOrigin: '512px 242px' }}
            />

            {/* 1. Top-Left Pointer Line: (409, 98) -> (371, 83) -> (288, 83) */}
            <motion.path
              d="M 409 98 L 371 83 L 288 83"
              fill="none"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            />
            {/* Top-Left Heading Short Underline (x=154..198, y=94) */}
            <motion.line
              x1="154"
              y1="94"
              x2="198"
              y2="94"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.35, delay: 0.32, ease: 'easeOut' }}
            />

            {/* 2. Bottom-Left Pointer Line: (445, 313) -> (326, 313) */}
            <motion.path
              d="M 445 313 L 326 313"
              fill="none"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
            />
            {/* Bottom-Left Heading Short Underline (x=122..166, y=313) */}
            <motion.line
              x1="122"
              y1="313"
              x2="166"
              y2="313"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.35, delay: 0.40, ease: 'easeOut' }}
            />

            {/* 3. Top-Right Pointer Line: (517, 175) -> (657, 175) -> (709, 127) -> (745, 127) */}
            <motion.path
              d="M 517 175 L 657 175 L 709 127 L 745 127"
              fill="none"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, delay: 0.13, ease: 'easeOut' }}
            />
            {/* Top-Right Heading Short Underline (x=801..845, y=127) */}
            <motion.line
              x1="801"
              y1="127"
              x2="845"
              y2="127"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.35, delay: 0.36, ease: 'easeOut' }}
            />

            {/* 4. Bottom-Right Pointer Line: (594, 238) -> (620, 254) -> (713, 254) -> (749, 295) -> (764, 295) */}
            <motion.path
              d="M 594 238 L 620 254 L 713 254 L 749 295 L 764 295"
              fill="none"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.55, delay: 0.23, ease: 'easeOut' }}
            />
            {/* Bottom-Right Heading Short Underline (x=820..864, y=305) */}
            <motion.line
              x1="820"
              y1="305"
              x2="864"
              y2="305"
              stroke="#ff6900"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                arePhonePointersActive
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.35, delay: 0.44, ease: 'easeOut' }}
            />

            {/* Target Dots with Sonar Pulse Rings & White Halo */}
            {[
              { cx: 409, cy: 98, delay: 0.02 },
              { cx: 445, cy: 313, delay: 0.12 },
              { cx: 517, cy: 175, delay: 0.07 },
              { cx: 594, cy: 238, delay: 0.17 },
            ].map((dot, idx) => (
              <g key={idx}>
                {/* Radiating Sonar Pulse Ring */}
                {arePhonePointersActive && (
                  <circle cx={dot.cx} cy={dot.cy} r="4.5" fill="none" stroke="#ff6900" strokeWidth="1.15" opacity="0.7">
                    <animate attributeName="r" values="4.5; 11.5; 11.5" keyTimes="0; 0.7; 1" dur="1.8s" begin={`${dot.delay + 0.3}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.7; 0; 0" keyTimes="0; 0.7; 1" dur="1.8s" begin={`${dot.delay + 0.3}s`} repeatCount="indefinite" />
                  </circle>
                )}
                {/* Soft White Outer Halo + Orange Ring + White Core */}
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={
                    arePhonePointersActive
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0, opacity: 0 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 16,
                    delay: dot.delay,
                  }}
                  style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
                >
                  <circle cx={dot.cx} cy={dot.cy} r="6.2" fill="rgba(255, 255, 255, 0.85)" />
                  <circle cx={dot.cx} cy={dot.cy} r="4.3" fill="#ff6900" />
                  <circle cx={dot.cx} cy={dot.cy} r="1.7" fill="#FFFFFF" />
                </motion.g>
              </g>
            ))}
          </svg>

          {/* ================================================================= */}
          {/* 4 ANIMATED PHONE CALLOUT BLOCKS (Locked to 1024x485 coords)       */}
          {/* ================================================================= */}

          {/* 1. TOP-LEFT: SESSION DETAILS */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '10.65%',
              top: '13.6%',
              width: '20.996%',
            }}
            initial={{ opacity: 0, x: -16, y: 6 }}
            animate={
              arePhonePointersActive
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: -16, y: 6 }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: 0.20,
            }}
          >
            <div className="flex items-start gap-[6.0%]">
              <div className="w-[14.5%] aspect-square rounded-[22%] bg-[#F7E8DE] flex items-center justify-center shrink-0 shadow-sm">
                <CalendarSessionIcon />
              </div>
              <div className="flex-1 min-w-0">
                <h4
                  className="text-[#ff6900] font-bold uppercase tracking-[0.02em] leading-[1.16] whitespace-nowrap"
                  style={{ fontSize: '1.18cqw' }}
                >
                  SESSION DETAILS
                </h4>
                <p
                  className="text-[#23272F] font-normal leading-[1.42] mt-[17%] whitespace-nowrap"
                  style={{ fontSize: '1.04cqw' }}
                >
                  View the date, time and
                  <br />
                  status of your training
                  <br />
                  session at a glance.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 2. BOTTOM-LEFT: VISUAL BREATHING FEEDBACK */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '7.52%',
              top: '58.8%',
              width: '24.512%',
            }}
            initial={{ opacity: 0, x: -16, y: 6 }}
            animate={
              arePhonePointersActive
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: -16, y: 6 }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: 0.30,
            }}
          >
            <div className="flex items-start gap-[5.5%]">
              <div className="w-[12.4%] aspect-square rounded-[22%] bg-[#F7E8DE] flex items-center justify-center shrink-0 shadow-sm">
                <LungsHealthIcon />
              </div>
              <div className="flex-1 min-w-0">
                <h4
                  className="text-[#ff6900] font-bold uppercase tracking-[0.02em] leading-[1.16] whitespace-nowrap"
                  style={{ fontSize: '1.18cqw' }}
                >
                  VISUAL BREATHING FEEDBACK
                </h4>
                <p
                  className="text-[#23272F] font-normal leading-[1.42] mt-[15%] whitespace-nowrap"
                  style={{ fontSize: '1.04cqw' }}
                >
                  See your lung capacity
                  <br />
                  visualised and follow guided
                  <br />
                  inhale and exhale sessions.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 3. TOP-RIGHT: TRAINING PERFORMANCE */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '73.8%',
              top: '20.7%',
              width: '22.461%',
            }}
            initial={{ opacity: 0, x: 16, y: 6 }}
            animate={
              arePhonePointersActive
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: 16, y: 6 }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: 0.25,
            }}
          >
            <div className="flex items-start gap-[6.0%]">
              <div className="w-[13.5%] aspect-square rounded-[22%] bg-[#F7E8DE] flex items-center justify-center shrink-0 shadow-sm">
                <SolidBarChartIcon />
              </div>
              <div className="flex-1 min-w-0">
                <h4
                  className="text-[#ff6900] font-bold uppercase tracking-[0.02em] leading-[1.16] whitespace-nowrap"
                  style={{ fontSize: '1.18cqw' }}
                >
                  TRAINING PERFORMANCE
                </h4>
                <p
                  className="text-[#23272F] font-normal leading-[1.42] mt-[16%] whitespace-nowrap"
                  style={{ fontSize: '1.04cqw' }}
                >
                  Check your session duration,
                  <br />
                  achieved volume and target
                  <br />
                  completion in real time.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 4. BOTTOM-RIGHT: SAVE YOUR PROGRESS */}
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              left: '75.68%',
              top: '57.2%',
              width: '21.484%',
            }}
            initial={{ opacity: 0, x: 16, y: 6 }}
            animate={
              arePhonePointersActive
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: 16, y: 6 }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 22,
              delay: 0.35,
            }}
          >
            <div className="flex items-start gap-[6.36%]">
              <div className="w-[14.1%] aspect-square rounded-[22%] bg-[#F7E8DE] flex items-center justify-center shrink-0 shadow-sm">
                <PdfReportIcon />
              </div>
              <div className="flex-1 min-w-0">
                <h4
                  className="text-[#ff6900] font-bold uppercase tracking-[0.02em] leading-[1.16] whitespace-nowrap"
                  style={{ fontSize: '1.18cqw' }}
                >
                  SAVE YOUR PROGRESS
                </h4>
                <p
                  className="text-[#23272F] font-normal leading-[1.42] mt-[17%] whitespace-nowrap"
                  style={{ fontSize: '1.04cqw' }}
                >
                  Download detailed session
                  <br />
                  reports to track your
                  <br />
                  improvement over time.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
        </>
      )}
    </div>
  );
};

export default DashboardSectionOverlay;
