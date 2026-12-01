import React from "react";
import YouTubeSection from "../sections/youtube/YouTubeSection";
import BreathingCtaSection from "../sections/cta/BreathingCtaSection";
import PartnersSection from "../sections/partners/PartnersSection";
import Footer from "./Footer";

interface LandingBottomSectionsProps {
  onBookDemo?: () => void;
}

/**
 * LandingBottomSections
 * 
 * Drop-in wrapper component containing the bottom landing page sections:
 * 1. YouTubeSection      - Dedicated YouTube showcase (first 5 channel videos + YouTube button)
 * 2. BreathingCtaSection - Minimal editorial CTA section ("Know Your Lungs, Train Better.")
 * 3. PartnersSection     - Infinite scrolling partner logos marquee
 * 4. Footer              - Cinematic GSAP animated footer with aurora glow
 */
export const LandingBottomSections: React.FC<LandingBottomSectionsProps> = React.memo(({
  onBookDemo,
}) => {
  return (
    <div className="w-full bg-background text-foreground overflow-x-hidden relative">
      {/* Upper Sections (relative z-10 with opaque background to curtain-reveal the footer) */}
      <div className="relative z-10 bg-background">
        {/* Dedicated YouTube Section directly below the Phone section */}
        <YouTubeSection />

        {/* Editorial CTA Section directly above Partners & Supporters */}
        <BreathingCtaSection onBookDemo={onBookDemo} />

        {/* Partners & Supporters Infinite Marquee */}
        <PartnersSection />
      </div>

      {/* Cinematic Footer */}
      <Footer />
    </div>
  );
});

export default LandingBottomSections;
