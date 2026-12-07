import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import { AudioProvider } from "./contexts/AudioContext";
import { ScrollScene3D } from "./components/three/ScrollScene3D";
import { ElasticGridCanvas } from "./components/ElasticGridCanvas";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SushiConveyor3D } from "./components/SushiConveyor3D";
import { ProjectsBento } from "./components/ProjectsBento";
import { IntroSequence } from "./components/IntroSequence";
import {
  ScrollPanChapter,
  ScrollProgressRail,
  ScrollStatement,
  ScrollVelocityMarquee,
} from "./components/ScrollFX";
import {
  AnthemPlayerSection,
  ContactFinale,
  CurvedCylinderShowcase,
  FaqSection,
  FatherTributeSection,
  FloatingAudioDock,
  HeritageSection,
  HonorsSection,
  MomentsSection,
  PrinciplesSection,
  SiteFooter,
  YounglancersSection,
} from "./components/PortfolioSections";
import {
  CommandPaletteModal,
  CustomCursor,
  DemoViewerModal,
  LightboxModal,
  ToastBanner,
} from "./components/Overlays";

gsap.registerPlugin(ScrollTrigger);

function PortfolioShell() {
  const { reducedMotion } = useTheme();
  const lenisRef = useRef<Lenis | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [introDone, setIntroDone] = useState(() => {
    try {
      if (new URLSearchParams(window.location.search).has("intro")) return false;
      return sessionStorage.getItem("krushnaraj-intro-seen") === "true";
    } catch {
      return true;
    }
  });

  const handleIntroDone = useCallback(() => {
    try {
      sessionStorage.setItem("krushnaraj-intro-seen", "true");
    } catch {
      // ignore
    }
    setIntroDone(true);
  }, []);

  const [cmdOpen, setCmdOpen] = useState(false);
  const [demoModal, setDemoModal] = useState<{ url: string; title: string } | null>(
    null
  );
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(
    null
  );
  const [toast, setToast] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = "krushuchudasama03@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      showToast("Copied krushuchudasama03@gmail.com");
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      showToast(email);
    }
  }, [showToast]);

  const handleScrollTo = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -72, duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [reducedMotion]
  );

  // Initialize Lenis + GSAP ScrollTrigger (after the intro releases the page)
  useEffect(() => {
    if (reducedMotion || !introDone) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Progressive GSAP ScrollTrigger reveals
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gs-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, introDone]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen selection:bg-[var(--brand-soft)] selection:text-[var(--ink)]">
        {/* Top Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[var(--brand)] z-[60]"
        />

        {/* Persistent 3D Scroll-Driven WebGL Wave Grid */}
        <ScrollScene3D />

        {/* Interactive Elastic Thread Grid & Celestial Stars */}
        <ElasticGridCanvas />

        {/* Floating Glass Navbar */}
        <Navbar onOpenCmd={() => setCmdOpen(true)} onScrollTo={handleScrollTo} />

        {/* Fixed section progress rail */}
        <ScrollProgressRail />

        {/* Main Content */}
        <main className="relative z-10">
          <HeroSection
            onScrollTo={handleScrollTo}
            onCopyEmail={handleCopyEmail}
            onOpenDemo={(url, title) => setDemoModal({ url, title })}
          />

          <ScrollStatement />

          <ScrollVelocityMarquee />

          <ScrollPanChapter />

          <YounglancersSection />

          <CurvedCylinderShowcase
            onScrollTo={handleScrollTo}
            onOpenDemo={(url, title) => setDemoModal({ url, title })}
          />

          <SushiConveyor3D
            onOpenDemo={(url, title) => setDemoModal({ url, title })}
            onToast={showToast}
          />

          <ProjectsBento
            onOpenDemo={(url, title) => setDemoModal({ url, title })}
          />

          <AnthemPlayerSection />

          <HeritageSection />

          <FatherTributeSection />

          <MomentsSection
            onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
          />

          <HonorsSection />

          <PrinciplesSection />

          <FaqSection />

          <ContactFinale onCopyEmail={handleCopyEmail} copied={copiedEmail} />
        </main>

        <SiteFooter onScrollTo={handleScrollTo} />

        {/* Persistent Floating Audio Dock */}
        <FloatingAudioDock />

        {/* Modals & Overlays */}
        <CommandPaletteModal
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onScrollTo={handleScrollTo}
          onOpenDemo={(url, title) => setDemoModal({ url, title })}
          onCopyEmail={handleCopyEmail}
        />

        <DemoViewerModal demo={demoModal} onClose={() => setDemoModal(null)} />

        <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />

        <CustomCursor />

        <ToastBanner message={toast} />

        {!introDone && <IntroSequence onDone={handleIntroDone} />}
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AudioProvider>
        <PortfolioShell />
      </AudioProvider>
    </ThemeProvider>
  );
}
