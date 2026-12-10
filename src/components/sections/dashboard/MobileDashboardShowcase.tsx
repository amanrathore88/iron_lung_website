import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface MobileDashboardShowcaseProps {
  onContactUs?: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MobileDashboardShowcase: React.FC<MobileDashboardShowcaseProps> = ({
  onContactUs,
}) => {
  return (
    <section
      id="mobile-dashboard-details"
      className="md:hidden relative w-full bg-[#FAF7F2] text-[#0A1118] px-5 pt-10 pb-14 border-t border-black/[0.05] overflow-hidden"
    >
      <div className="w-full max-w-[360px] mx-auto flex flex-col items-center">
        {/* 1. Centered Section Heading */}
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="text-center text-[13px] xs:text-[14px] font-bold uppercase tracking-[0.14em] text-[#0A1118] leading-[1.45]"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          REAL-TIME LUNG
          <br />
          <span className="text-[#ff6900]">METRICS &amp; REPORTS</span>
        </motion.h3>

        {/* 2. Overlapping Athlete Photo + Phone Session Report Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="w-full mt-7 relative"
        >
          {/* Right: Athlete Photo */}
          <div className="w-[74%] ml-auto aspect-[16/10] rounded-xl overflow-hidden shadow-[0_12px_28px_rgba(10,17,24,0.16)] bg-[#0A1118]">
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
        </motion.div>

        {/* 3. Bold Statement Copy */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="mt-6 text-left text-[17px] xs:text-[18.5px] font-bold uppercase tracking-[-0.015em] leading-[1.3] text-[#0A1118]"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          TRACK EVERY BREATH, MONITOR YOUR LUNG SCORE, AND TRAIN SMARTER EVERY SINGLE DAY.
        </motion.p>

        {/* 4. Centered Subtle Expert Consultation CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="mt-7 flex justify-center w-full"
        >
          <button
            type="button"
            onClick={() => onContactUs?.()}
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#ff6900] hover:bg-[#ff7a1a] active:scale-[0.98] text-white text-xs font-semibold uppercase tracking-[0.12em] shadow-[0_8px_22px_rgba(255,105,0,0.28)] transition-all cursor-pointer"
          >
            <span>Speak with an Expert</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default MobileDashboardShowcase;
