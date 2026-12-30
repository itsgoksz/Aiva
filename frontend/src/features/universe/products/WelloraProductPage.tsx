/**
 * WelloraProductPage: what Wellora is, why it was built and how it works.
 * Every claim and number here should match the Wellora app and its README.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import WelloraHeroSection from "./wellora/components/WelloraHeroSection";
import WelloraStorySection from "./wellora/components/WelloraStorySection";
import WelloraLoggingSection from "./wellora/components/WelloraLoggingSection";
import WelloraScreensSection from "./wellora/components/WelloraScreensSection";
import WelloraTrustSection from "./wellora/components/WelloraTrustSection";
import WelloraFinalCTA from "./wellora/components/WelloraFinalCTA";
import WelloraFooter from "./wellora/components/WelloraFooter";
import { glideTo } from "./wellora/glideTo";
import ProductAtmosphere from "./components/ProductAtmosphere";
import ProductCinematicCardStage from "./components/ProductCinematicCardStage";

export default function WelloraProductPage() {
  const [showEnterTransition, setShowEnterTransition] = useState(true);

  // Scroll to top on mount & enforce Wellora color tokens
  useEffect(() => {
    window.scrollTo(0, 0);

    // Enforce Wellora palette tokens (Deep Organic Obsidian + Emerald)
    document.documentElement.style.setProperty("--color-accent", "#2ECC71");
    document.documentElement.style.setProperty("--color-accent-subtle", "rgba(46, 204, 113, 0.15)");
    document.documentElement.style.setProperty("--color-bg-primary", "#060C08");
    document.documentElement.style.setProperty("--color-bg-secondary", "#09130D");
    document.documentElement.style.setProperty("--color-bg-tertiary", "#0E1A12");

    return () => {
      // Revert to default/Aiva on unmount
      document.documentElement.style.setProperty("--color-accent", "#A66B8E");
      document.documentElement.style.setProperty("--color-accent-subtle", "rgba(166, 107, 142, 0.15)");
      document.documentElement.style.setProperty("--color-bg-primary", "#120B0F");
      document.documentElement.style.setProperty("--color-bg-secondary", "#120B0F");
      document.documentElement.style.setProperty("--color-bg-tertiary", "#140C11");
    };
  }, []);

  return (
    <div 
      className="relative min-h-screen selection:bg-[#2ECC71] selection:text-black"
      style={{ backgroundColor: "#060C08", color: "#FFFFFF" }}
    >
      {/* Seamless Enter World Transition */}
      <AnimatePresence>
        {showEnterTransition && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onAnimationComplete={() => setShowEnterTransition(false)}
            style={{
              position: "fixed",
              top: 0, left: 0, right: 0, bottom: 0,
              zIndex: 9999,
              backgroundColor: "#2ECC71",
              pointerEvents: "none"
            }}
          />
        )}
      </AnimatePresence>

      {/* Subtle Starfield & Product Atmosphere */}
      <ProductAtmosphere 
        accentColor="#2ECC71"
        secondaryAccent="#27AE60"
        bgBaseColor="#060C08"
      />

      {/* Foreground Content */}
      <div style={{ position: "relative", zIndex: 10 }}>
        {/* Navigation Bar */}
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: "1rem max(1rem, 4vw)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            background: "rgba(6, 12, 8, 0.8)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          {/* Back to Universe */}
          <Link
            to="/#products"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              textDecoration: "none",
              color: "rgba(255, 255, 255, 0.6)",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 400,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)")}
          >
            <ArrowLeft size={16} />
            <span
              className="hidden sm:inline"
              style={{
                fontFamily: "'Space Grotesk', 'Inter', sans-serif",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontSize: "0.75rem",
                color: "rgba(255, 255, 255, 0.4)",
              }}
            >
              NAMMA UNIVERSE
            </span>
          </Link>

          {/* Product Wordmark */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <div
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "8px",
                background: "#2ECC71",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "0.75rem",
                color: "#060C08",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              W
            </div>
            <span
              style={{
                fontFamily: "'Space Grotesk', 'Inter', sans-serif",
                fontWeight: 700,
                fontSize: "1.05rem",
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
              }}
            >
              Wellora
            </span>
            <span 
              className="hidden md:inline text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/25"
            >
              Food logging
            </span>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <a
              href="#try"
              onClick={glideTo("try", { clearNav: true })}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-[#060C08] bg-[#2ECC71] hover:bg-[#27ae60] transition-colors duration-200"
              style={{ boxShadow: "0 4px 14px rgba(46, 204, 113, 0.35)" }}
            >
              Try a meal
            </a>
          </div>
        </nav>

        {/* Master Product Sections */}
        <main>
          <WelloraHeroSection />
          <div id="story">
          <ProductCinematicCardStage
            accentColor="#2ECC71"
            planetOffset={3}
            stages={[
              { id: "story", short: "STORY", content: <WelloraStorySection /> },
              { id: "logging", short: "LOGGING", content: <WelloraLoggingSection /> },
              { id: "screens", short: "THE APP", content: <WelloraScreensSection /> },
              { id: "trust", short: "TRUST", content: <WelloraTrustSection /> },
            ]}
          />
          </div>
          <WelloraFinalCTA />
        </main>

        <WelloraFooter />
      </div>
    </div>
  );
}
