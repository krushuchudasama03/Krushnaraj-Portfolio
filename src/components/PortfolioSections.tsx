import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Disc3,
  Globe,
  Mail,
  Mic,
  Pause,
  Play,
  Plus,
  Send,
  Sparkles,
  Trophy,
} from "lucide-react";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import {
  FAQS,
  HONORS,
  PERSONAL_HERO_IMAGES,
  PORTRAIT_MOMENTS,
  PRINCIPLES,
  PROJECT_HERO_IMAGES,
} from "../data/portfolioData";
import { formatTime, useAnthemAudio } from "../contexts/AudioContext";
import { AccentColor, useTheme } from "../contexts/ThemeContext";

export function YounglancersSection() {
  return (
    <section
      id="younglancers"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="glass-tile rounded-[32px] p-7 sm:p-12">
          <div className="eyebrow-star">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>YOUTH CREATOR COLLECTIVE</span>
          </div>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-extrabold text-[var(--ink)]">
            Younglancers
          </h2>
          <p className="mt-4 max-w-[740px] text-sm sm:text-base leading-relaxed text-[var(--ink-2)]">
            Co-Founded and engineered by Krushnarajsinh Chudasama. Younglancers
            is a high-caliber youth collective built on a singular ethos:{" "}
            <em className="text-[var(--ink)] font-medium">
              Young creators. Real deliverables. Zero fluff.
            </em>{" "}
            We bridge student prodigies with production client projects in
            engineering, AI, design, and media.
          </p>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Co-Founder", sub: "Executive & Tech Lead" },
              { title: "3 Members", sub: "Core Creators & Coders" },
              { title: "100% Real", sub: "Shipped Production Code" },
              { title: "Global Impact", sub: "Live on GitHub Pages" },
            ].map((st) => (
              <div
                key={st.title}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/50 p-4 sm:p-5"
              >
                <div className="font-serif-display text-xl sm:text-2xl font-bold text-[var(--brand-ink)]">
                  {st.title}
                </div>
                <div className="mt-1 text-xs text-[var(--ink-2)]">{st.sub}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://krushuchudasama03.github.io/Younglancers/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--ink)] text-[var(--bg)] px-5 py-3 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Visit Younglancers Platform</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/krushuchudasama03/Younglancers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)]/50 px-5 py-3 text-xs sm:text-sm font-medium text-[var(--ink)] hover:border-[var(--brand)] transition-colors"
            >
              <span>View Organization Repos</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CurvedCylinderShowcase({
  onScrollTo,
  onOpenDemo,
}: {
  onScrollTo: (id: string) => void;
  onOpenDemo: (url: string, title: string) => void;
}) {
  return (
    <section
      id="project-hero"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="glass-tile relative rounded-[32px] overflow-hidden min-h-[540px] sm:min-h-[600px] flex flex-col justify-between">
          {/* 16-Slice 3D Curved Cylinder Band */}
          <TiltedGridHero
            images={PROJECT_HERO_IMAGES}
            speed={4.2}
            tileHeight={32}
            axis={64}
            curve={78}
            fade={14}
            className="absolute inset-0 h-full w-full"
          />

          {/* Scrim for readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--bg)]/95 via-[var(--bg)]/60 to-[var(--bg)]/90"
          />

          <div className="relative z-10 p-7 sm:p-12 text-center max-w-[780px] mx-auto">
            <div className="eyebrow-star mx-auto">
              <Sparkles className="w-3 h-3 text-[var(--brand)]" />
              <span>LIVE PROJECT SCREENSHOTS · 3D SHOWCASE</span>
            </div>
            <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-black text-[var(--ink)] leading-[1.08]">
              Every system,
              <br />
              <em className="glint font-semibold">brought into focus.</em>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[var(--ink-2)] leading-relaxed">
              Six shipped systems, captured exactly as they run in production.
              Screenshots curve in from one edge, flatten through the centre,
              then fade away round the other.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <LiquidButton
                size="lg"
                onClick={() => onScrollTo("projects")}
                className="rounded-full text-[var(--ink)] font-semibold"
              >
                Browse All Systems
              </LiquidButton>
              <button
                type="button"
                onClick={() =>
                  onOpenDemo(
                    "demos/sentinel-shield.html",
                    "Sentinel Shield AI — Interactive Cyber Defense"
                  )
                }
                className="rounded-full border border-[var(--line-strong)] bg-[var(--surface-strong)] px-5 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--brand)] transition-colors cursor-pointer"
              >
                Open Sentinel Shield
              </button>
            </div>
          </div>

          <div className="relative z-10 pb-5 px-4 text-center font-mono-code text-[10px] tracking-[0.2em] text-[var(--ink-3)] uppercase">
            FOCUSFORGE · SENTINEL SHIELD · CIVILASSIST AI · JARVIS · YOUNGLANCERS · CYBER SHIELD
          </div>
        </div>
      </div>
    </section>
  );
}

export function AnthemPlayerSection() {
  const { isPlaying, currentTime, duration, togglePlay, seek } = useAnthemAudio();
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    seek(ratio);
  };

  return (
    <section
      id="anthem"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[900px]">
        <div className="glass-tile rounded-[32px] p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div
              className={`h-14 w-14 rounded-2xl border border-[var(--brand)]/40 bg-[var(--brand-soft)] flex items-center justify-center text-[var(--brand)] shrink-0 ${
                isPlaying ? "animate-spin" : ""
              }`}
              style={{ animationDuration: "6s" }}
            >
              <Disc3 className="w-7 h-7" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="font-mono-code text-[10px] font-semibold tracking-widest uppercase text-[var(--brand-ink)]">
                ORIGINAL SOUNDTRACK
              </div>
              <h3 className="mt-1 font-serif-display text-xl sm:text-2xl font-bold text-[var(--ink)]">
                The Royal Anthem of Krushnarajsinh
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[var(--ink-2)]">
                Custom symphonic score celebrating the Raa Chudasama heritage &amp;
                modern engineering vision.
              </p>
            </div>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause Anthem" : "Play Anthem"}
              className="h-12 w-12 rounded-full bg-[var(--brand)] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer shrink-0"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </button>
          </div>

          {/* Scrubber */}
          <div
            onClick={handleScrub}
            role="slider"
            aria-label="Audio progress scrubber"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            className="mt-6 h-2 w-full rounded-full bg-[var(--line)] overflow-hidden cursor-pointer"
          >
            <div
              className="h-full rounded-full bg-[var(--brand)] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between font-mono-code text-xs text-[var(--ink-3)]">
            <span>{formatTime(currentTime)}</span>

            {/* Equalizer */}
            <div className="flex items-end gap-1 h-4" aria-hidden="true">
              {[0, 0.2, 0.4, 0.15, 0.35].map((delay, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full bg-[var(--brand)] ${
                    isPlaying ? "eq-bar" : ""
                  }`}
                  style={{
                    height: isPlaying ? "100%" : "35%",
                    animationDelay: `${delay}s`,
                  }}
                />
              ))}
            </div>

            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FloatingAudioDock() {
  const { isPlaying, currentTime, togglePlay } = useAnthemAudio();
  if (!isPlaying && currentTime === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-5 right-5 z-40 rounded-full border border-[var(--line-strong)] bg-[var(--surface-strong)] backdrop-blur-xl px-3.5 py-2 shadow-2xl flex items-center gap-3"
    >
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause Royal Anthem" : "Play Royal Anthem"}
        className="h-8 w-8 rounded-full bg-[var(--brand)] text-white flex items-center justify-center cursor-pointer"
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5" />
        ) : (
          <Play className="w-3.5 h-3.5 ml-0.5" />
        )}
      </button>
      <div className="leading-tight">
        <div className="font-serif-display text-xs font-bold text-[var(--ink)]">
          Royal Anthem
        </div>
        <div className="font-mono-code text-[10px] text-[var(--brand-ink)]">
          {formatTime(currentTime)}
        </div>
      </div>
    </motion.div>
  );
}

export function HeritageSection() {
  return (
    <section
      id="heritage"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="glass-tile rounded-[32px] p-7 sm:p-12">
          <div className="text-center max-w-[780px] mx-auto">
            <img
              src="assets/img/raa-chudasama-emblem.jpg"
              alt="Official Royal Seal of Raa Chudasama Dynasty"
              className="mx-auto h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover border-2 border-[var(--brand)]/60 shadow-xl"
              loading="lazy"
            />
            <div className="mt-5 eyebrow-star mx-auto">
              <Sparkles className="w-3 h-3 text-[var(--brand)]" />
              <span>રા&apos; (RAA) · SOVEREIGN DYNASTY OF SORATH</span>
            </div>
            <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-extrabold text-[var(--ink)]">
              The Chudasama Legacy
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[var(--ink-2)] leading-relaxed">
              Reigning for over six centuries (875–1472 CE) across Saurashtra
              from the formidable citadel of Uparkot and Junagadh. Krushnarajsinh
              descends from this legendary lineage of warrior-kings whose valor
              and unwavering sovereignty shaped the cultural spine of Gujarat.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: "Kingdom of Sorath",
                desc: "Centuries of sovereign rule from historic capitals Junagadh and Vanthali, defending cultural independence against imperial conquests.",
              },
              {
                title: "Revered Monarchs",
                desc: "Celebrated kings including Ra Navghan, Raa Khengar, and Ra Mandalika III — immortally sung in Gujarati bardic literature.",
              },
              {
                title: "Fortress of Uparkot",
                desc: "Ancient monolithic rock-cut Buddhist caves, impregnable triple-ring ramparts, and the sacred wells of Navghan Kuvo and Adi Kadi Vav.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/50 p-6"
              >
                <h3 className="font-serif-display text-lg font-bold text-[var(--brand-ink)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--ink-2)]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FatherTributeSection() {
  return (
    <section
      id="father"
      className="relative z-10 py-12 sm:py-20 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[980px]">
        <div className="glass-tile rounded-[32px] p-7 sm:p-10 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-7 items-center">
          <img
            src="assets/img/father-indravijaysinh.jpg"
            alt="Indravijaysinh Chudasama — President of Rajput Samaj, Bhayavadar"
            className="w-full h-64 md:h-72 rounded-2xl object-cover border border-[var(--line-strong)] shadow-lg"
            loading="lazy"
          />
          <div>
            <div className="eyebrow-star">
              <Sparkles className="w-3 h-3 text-[var(--brand)]" />
              <span>PILLAR OF PRINCIPLE &amp; SERVICE</span>
            </div>
            <h3 className="mt-4 font-serif-display text-2xl sm:text-3xl font-extrabold text-[var(--ink)]">
              Indravijaysinh Chudasama
            </h3>
            <p className="mt-1.5 font-mono-code text-xs text-[var(--brand-ink)]">
              President, Rajput Samaj (Bhayavadar) · Leader, Bharatiya Janata
              Party (BJP), Rajkot
            </p>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-2)]">
              A distinguished leader devoted to social unity, traditional Rajput
              values, and selfless public governance. Through his stewardship of
              the Rajput Samaj and active political service with the BJP in
              Rajkot district, Indravijaysinh has championed community
              development, youth education, and cultural preservation. His
              integrity and steadfast courage serve as Krushnarajsinh&apos;s
              primary guiding compass.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MomentsSection({
  onOpenLightbox,
}: {
  onOpenLightbox: (src: string, caption: string) => void;
}) {
  return (
    <section
      id="moments"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[760px]">
          <div className="eyebrow-star">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>THE JOURNEY BEHIND THE CODE</span>
          </div>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-extrabold text-[var(--ink)]">
            Character, Clarity &amp; Drive
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-2)]">
            Glimpses of Krushnarajsinh — ambition, quiet resilience, and
            boundless horizons.
          </p>
        </div>

        {/* 3D Curved Photo Reel */}
        <div className="mt-10 glass-tile relative rounded-[32px] overflow-hidden min-h-[440px] sm:min-h-[500px] flex flex-col justify-between">
          <TiltedGridHero
            images={PERSONAL_HERO_IMAGES}
            speed={4.5}
            tileHeight={34}
            aspectRatio={4 / 3}
            axis={64}
            curve={76}
            fade={14}
            className="absolute inset-0 h-full w-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--bg)]/95 via-[var(--bg)]/55 to-[var(--bg)]/90"
          />

          <div className="relative z-10 p-7 sm:p-10 text-center max-w-[660px] mx-auto">
            <div className="eyebrow-star mx-auto">
              <Sparkles className="w-3 h-3 text-[var(--brand)]" />
              <span>PERSONAL MOMENTS · 3D PHOTO REEL</span>
            </div>
            <h3 className="mt-4 font-serif-display text-2xl sm:text-4xl font-black text-[var(--ink)] leading-tight">
              Legacy in Motion,
              <br />
              <em className="glint font-semibold">Rooted in Heritage.</em>
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-[var(--ink-2)]">
              Photographs curve through the 3D cylinder. Explore the drive,
              ancestral roots, and vision of Krushnarajsinh Chudasama.
            </p>
          </div>

          <div className="relative z-10 pb-4 px-4 text-center font-mono-code text-[10px] tracking-[0.2em] text-[var(--ink-3)] uppercase">
            FORWARD MOMENTUM · GROUNDED IN CLARITY · BOUNDLESS HORIZON · FATHER TRIBUTE · RAA SEALS
          </div>
        </div>

        {/* 3-Card Portrait Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PORTRAIT_MOMENTS.map((m) => (
            <motion.div
              key={m.title}
              whileHover={{ y: -5 }}
              onClick={() => onOpenLightbox(m.src, `${m.title} — ${m.desc}`)}
              data-cursor="VIEW"
              className="glass-tile group relative h-[380px] rounded-3xl overflow-hidden cursor-pointer"
            >
              <img
                src={m.src}
                alt={m.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-6 flex flex-col justify-end">
                <span className="inline-block self-start rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-2.5 py-1 font-mono-code text-[10px] font-semibold tracking-wider text-white">
                  {m.badge}
                </span>
                <h4 className="mt-2.5 font-serif-display text-xl font-bold text-white">
                  {m.title}
                </h4>
                <p className="mt-1 text-xs text-white/80">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HonorsSection() {
  const icons = [Award, Trophy, Globe, Mic];
  return (
    <section
      id="speaking"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[760px]">
          <div className="eyebrow-star">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>ORATORY &amp; COMPETITIVE EXCELLENCE</span>
          </div>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-extrabold text-[var(--ink)]">
            The Voice Is The Bridge
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-2)]">
            Distinctions earned in national and international competitive arenas.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HONORS.map((h, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={h.title}
                whileHover={{ y: -4 }}
                className="glass-tile rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="h-11 w-11 rounded-2xl bg-[var(--brand-soft)] border border-[var(--brand)]/30 flex items-center justify-center text-[var(--brand)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="mt-4 font-mono-code text-[10px] font-semibold tracking-wider text-[var(--brand-ink)]">
                    {h.badge}
                  </div>
                  <h3 className="mt-1.5 font-serif-display text-lg font-bold text-[var(--ink)]">
                    {h.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-2)]">
                    {h.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PrinciplesSection() {
  return (
    <section
      id="about"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[760px]">
          <div className="eyebrow-star">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>ARCHITECTURAL PHILOSOPHY</span>
          </div>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-extrabold text-[var(--ink)]">
            Engineering Without Compromise
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-2)]">
            Three non-negotiable standards upheld across every codebase and
            platform.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRINCIPLES.map((p) => (
            <div key={p.num} className="glass-tile rounded-3xl p-7">
              <div className="font-mono-code text-2xl font-bold text-[var(--brand)]">
                {p.num}
              </div>
              <h3 className="mt-3 font-serif-display text-xl font-bold text-[var(--ink)]">
                {p.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[920px]">
        <div className="text-center max-w-[680px] mx-auto">
          <div className="eyebrow-star mx-auto">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>QUESTIONS BEFORE COLLABORATING</span>
          </div>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-extrabold text-[var(--ink)]">
            Answers to Common Inquiries
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.num}
                className="glass-tile rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-3.5 text-sm sm:text-base font-semibold text-[var(--ink)]">
                    <span className="font-mono-code text-xs text-[var(--brand-ink)]">
                      {item.num}
                    </span>
                    <span>{item.q}</span>
                  </span>
                  <Plus
                    className={`w-5 h-5 text-[var(--brand)] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0 text-sm leading-relaxed text-[var(--ink-2)] border-t border-[var(--line)]/60 mt-1 pt-4">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactFinale({
  onCopyEmail,
  copied,
}: {
  onCopyEmail: () => void;
  copied: boolean;
}) {
  return (
    <section
      id="contact"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 gs-reveal"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="glass-tile rounded-[36px] p-8 sm:p-16 text-center">
          <div className="eyebrow-star mx-auto">
            <Sparkles className="w-3 h-3 text-[var(--brand)]" />
            <span>DIRECT LINE OF COMMUNICATION</span>
          </div>

          <h2 className="mt-6 font-serif-display text-3xl sm:text-6xl font-black text-[var(--ink)] max-w-[820px] mx-auto leading-[1.08]">
            Let&apos;s build something{" "}
            <em className="glint font-semibold">exceptional.</em>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[var(--ink-2)] max-w-[640px] mx-auto">
            Whether it&apos;s an ambitious AI architecture, a production web
            platform, or a collaborative venture with Younglancers, reach out
            directly.
          </p>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-3 rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/65 px-5 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--brand)] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[var(--brand)]" />
              <span>krushuchudasama03@gmail.com</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-soft)] px-2.5 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--brand-ink)]">
                {copied ? (
                  <>
                    <Check className="w-3 h-3" /> COPIED
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> COPY
                  </>
                )}
              </span>
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a href="mailto:krushuchudasama03@gmail.com">
              <LiquidButton
                size="xl"
                className="rounded-full text-[var(--ink)] font-semibold"
              >
                <span>Send Direct Email</span>
                <Send className="w-4 h-4" />
              </LiquidButton>
            </a>
            <a
              href="https://github.com/krushuchudasama03"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)]/50 px-5 py-3 text-xs sm:text-sm font-medium text-[var(--ink)] hover:border-[var(--brand)] transition-colors"
            >
              <span>GitHub Repositories</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="https://krushuchudasama03.github.io/Younglancers/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)]/50 px-5 py-3 text-xs sm:text-sm font-medium text-[var(--ink)] hover:border-[var(--brand)] transition-colors"
            >
              <span>Younglancers</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({ onScrollTo }: { onScrollTo: (id: string) => void }) {
  const { accent, setAccent } = useTheme();
  const accents: { id: AccentColor; dot: string; label: string }[] = [
    { id: "champagne", dot: "#d9b77e", label: "Champagne" },
    { id: "moonstone", dot: "#a9bdeb", label: "Moonstone" },
    { id: "amethyst", dot: "#bba5ee", label: "Amethyst" },
    { id: "aurora", dot: "#8fd6c1", label: "Aurora" },
  ];

  return (
    <footer className="relative z-10 border-t border-[var(--line)] bg-[var(--surface)]/50 backdrop-blur-md py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onScrollTo("top")}
              className="font-serif-display text-lg font-bold text-[var(--ink)] cursor-pointer"
            >
              KRUSHNARAJ CHUDASAMA
            </button>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 font-mono-code text-[10px] font-semibold text-[var(--ink-2)]">
              <span className="status-dot" />
              ALL SYSTEMS READY
            </span>
          </div>

          <div className="flex flex-wrap gap-5 text-xs text-[var(--ink-2)]">
            {[
              { id: "top", label: "Top" },
              { id: "younglancers", label: "Younglancers" },
              { id: "projects", label: "Shipped" },
              { id: "anthem", label: "Anthem" },
              { id: "heritage", label: "Heritage" },
              { id: "father", label: "Legacy" },
              { id: "speaking", label: "Honors" },
              { id: "contact", label: "Contact" },
            ].map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => onScrollTo(l.id)}
                className="hover:text-[var(--brand-ink)] transition-colors cursor-pointer"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-3)]">
          <div>
            &copy; 2026 Krushnarajsinh Chudasama. Engineered with React, Three.js
            &amp; the Midnight v2 design aesthetic.
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono-code text-[10px] uppercase tracking-wider">
              PALETTE:
            </span>
            {accents.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAccent(a.id)}
                aria-label={a.label}
                className={`h-3.5 w-3.5 rounded-full cursor-pointer ${
                  accent === a.id
                    ? "ring-2 ring-[var(--ink)] ring-offset-1 ring-offset-[var(--bg)]"
                    : "opacity-70 hover:opacity-100"
                }`}
                style={{ backgroundColor: a.dot }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
