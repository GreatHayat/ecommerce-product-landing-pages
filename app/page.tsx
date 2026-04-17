/**
 * Portable Blender – High-Conversion Landing Page
 * Market: Saudi Arabia (KSA)
 * Stack: React 18 + TypeScript + TailwindCSS + Lucide React
 *
 * ── Conversion Architecture ──────────────────────────────────────────────────
 *  1. AnnouncementBar     – Marquee: COD / Free Delivery / 2-3 Days
 *  2. StickyNav           – Appears after hero scroll; price + CTA always visible
 *  3. HeroSection         – Above-fold: image, price, urgency pill, CTA, trust
 *  4. SocialProofBar      – 4 trust metrics on dark green band
 *  5. UrgencySection      – Live countdown + stock progress bar
 *  6. ModesSection        – Tabbed 4-mode showcase
 *  7. BenefitsSection     – Alternating outcome-driven layout
 *  8. MidCTABanner        – Mid-page CTA (re-capture scrollers)
 *  9. ReviewsSection      – 3 verified KSA customer reviews + UGC placeholder
 * 10. ComparisonSection   – Feature table vs. ordinary blenders
 * 11. GuaranteeSection    – COD / Free Delivery / 30-Day Return cards
 * 12. FAQSection          – 5 objection-killing accordion items
 * 13. FinalCTA            – Full-width closing offer
 * 14. Footer
 * 15. StickyMobileCTA     – Fixed bottom bar (mobile only)
 * ─────────────────────────────────────────────────────────────────────────────
 */
"use client";
import { useState, useEffect } from "react";
import {
  X,
  Zap,
  Star,
  Baby,
  Leaf,
  Flame,
  Truck,
  Check,
  Users,
  Shield,
  Package,
  Droplets,
  Sparkles,
  Snowflake,
  RefreshCw,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import HeroSection2 from "@/components/HeroSection";
import TestimonialsSection from "@/components/Testimonials";

// ─── Brand Tokens ─────────────────────────────────────────────────────────────
const C = {
  green: "#0A5C44", // Primary brand green
  greenLight: "#E8F4EF", // Light green tint
  greenDark: "#073D2E", // Dark green for hover
  amber: "#C8860A", // CTA gold / amber
  amberHover: "#B07208",
  bg: "#FAFAF7", // Warm off-white page background
  ink: "#1A1A18", // Near-black text
};

// ─── Types ────────────────────────────────────────────────────────────────────
interface FAQItem {
  q: string;
  a: string;
}

interface Mode {
  label: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  accent: string;
  lightBg: string;
  imagePath: string;
}
interface Benefit {
  num: string;
  icon: React.ReactNode;
  tag: string;
  title: string;
  desc: string;
  imagePath: string;
}
interface Stat {
  icon: React.ReactNode;
  value: string;
  label: string;
}
interface Guarantee {
  icon: React.ReactNode;
  iconColor: string;
  title: string;
  desc: string;
}

// ─── Static Data ──────────────────────────────────────────────────────────────
const MODES: Mode[] = [
  {
    label: "Juice",
    icon: <Droplets size={18} />,
    title: "Juice Mode",
    desc: "Smart speed control blends fresh fruits and vegetables into silky-smooth, nutrient-rich juices. Vitamins stay intact — no heat, no oxidation, just pure flavour.",
    accent: "#D97706",
    lightBg: "#FEF3C7",
    imagePath: "/juice-mode.png",
  },
  {
    label: "Baby Food",
    icon: <Baby size={18} />,
    title: "Baby Food Mode",
    desc: "Gentle, controlled blending produces perfectly smooth purees for infants. BPA-free food-grade stainless steel means zero harmful chemicals — 100% parent-approved.",
    accent: "#DB2777",
    lightBg: "#FCE7F3",
    imagePath: "/baby-mode.png",
  },
  {
    label: "Ice Crush",
    icon: <Snowflake size={18} />,
    title: "Ice Crush Mode",
    desc: "12 stainless steel blades pulverise ice cubes and frozen fruit in seconds. Creates restaurant-quality slushy drinks and smoothie bowls right inside the cup.",
    accent: "#2563EB",
    lightBg: "#DBEAFE",
    imagePath: "/ice-mode.png",
  },
  {
    label: "Auto Clean",
    icon: <RefreshCw size={18} />,
    title: "Auto Clean — 30 sec",
    desc: "Fill with water, press once. Self-rinsing is complete in 30 seconds. No disassembly, no scrubbing. Your blender is ready for the next use immediately.",
    accent: "#0D9488",
    lightBg: "#CCFBF1",
    imagePath: "/clean-mode.png",
  },
];

const FAQS: FAQItem[] = [
  {
    q: "Is it safe to use for baby food?",
    a: "Absolutely. The vessel is made from BPA-free, food-grade 304 stainless steel — the same grade used in surgical instruments. The Baby Food mode applies gentle, controlled speed so purees come out perfectly smooth and safe for infants.",
  },
  {
    q: "How long does it keep drinks cold?",
    a: "The double-wall stainless steel vessel creates a thermal barrier that keeps drinks cold for 5+ hours. Ideal for long commutes, gym sessions, or Saudi road trips. It also keeps hot liquids warm for up to 3 hours.",
  },
  {
    q: "Does it really crush ice?",
    a: "Yes — 12 precision-engineered stainless steel blades tear through hard ice cubes and frozen fruit in seconds. No pre-thawing, no clogging. It handles anything you put in.",
  },
  {
    q: "Will it leak inside my bag?",
    a: "The leak-proof silicone seal creates a fully airtight closure tested at 360°. You can carry it sideways, upside down, or bouncing in a gym bag — nothing comes out.",
  },
  {
    q: "Is Cash on Delivery available?",
    a: "Yes! We offer COD (Cash on Delivery) across all cities in Saudi Arabia — Riyadh, Jeddah, Dammam, Mecca, Medina, and beyond. You only pay when your order arrives at your door. No credit card required.",
  },
];

const COMPARISON_ROWS = [
  { feature: "Portable & leak-proof", ours: true, theirs: false },
  { feature: "4 dedicated smart modes", ours: true, theirs: false },
  { feature: "Baby food dedicated mode", ours: true, theirs: false },
  { feature: "Keeps cold for 5+ hours", ours: true, theirs: false },
  { feature: "Auto clean in 30 seconds", ours: true, theirs: false },
  { feature: "12-blade stainless motor", ours: true, theirs: false },
  { feature: "BPA-free food-grade material", ours: true, theirs: "Varies" },
  { feature: "LED digital display", ours: true, theirs: false },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useCountdown(initialSecs: number) {
  const [secs, setSecs] = useState(initialSecs);
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return {
    h: String(Math.floor(secs / 3600)).padStart(2, "0"),
    m: String(Math.floor((secs % 3600) / 60)).padStart(2, "0"),
    s: String(secs % 60).padStart(2, "0"),
  };
}

function useScrolled(threshold = 600) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [threshold]);
  return scrolled;
}

// ─── Primitive Components ─────────────────────────────────────────────────────

/** Renders N filled amber stars */
function Stars({ count = 5, size = 14 }: { count?: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < count
              ? "text-amber-400 fill-amber-400"
              : "text-gray-200 fill-gray-200"
          }
        />
      ))}
    </div>
  );
}

/** Countdown digit block */
function TimeUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold text-white font-mono tabular-nums shadow-lg"
        style={{ background: C.green }}
      >
        {value}
      </div>
      <span className="text-[11px] uppercase tracking-widest text-gray-500 font-semibold">
        {label}
      </span>
    </div>
  );
}

/** Pill badge */
function Badge({
  children,
  variant = "green",
}: {
  children: React.ReactNode;
  variant?: "green" | "amber" | "red" | "gray" | "blue";
}) {
  const cls: Record<string, string> = {
    green: "bg-[#E8F4EF] text-[#0A5C44] border border-[#0A5C44]/20",
    amber: "bg-amber-50   text-amber-700  border border-amber-200",
    red: "bg-red-50     text-red-700    border border-red-200",
    gray: "bg-gray-100   text-gray-600   border border-gray-200",
    blue: "bg-blue-50    text-blue-700   border border-blue-200",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${cls[variant]}`}
    >
      {children}
    </span>
  );
}

/** Centered section wrapper */
function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="max-w-5xl mx-auto px-4 md:px-6">{children}</div>
    </section>
  );
}

// ─── 1. Announcement Bar ──────────────────────────────────────────────────────
function AnnouncementBar() {
  const items = [
    "🚚  Free Delivery Across All KSA",
    "💵  Cash on Delivery Available",
    "⚡  2–3 Days Fast Delivery",
    "🔄  30-Day Free Returns",
    "📦  5,000+ Happy Customers",
    "🛡️  BPA-Free & Food-Grade Safe",
  ];
  // Duplicate for seamless loop
  const all = [...items, ...items];
  return (
    <div className="overflow-hidden py-2.5" style={{ background: C.green }}>
      <div
        className="flex whitespace-nowrap"
        style={{ animation: "marquee 30s linear infinite" }}
      >
        {all.map((item, i) => (
          <span key={i} className="mx-10 text-sm font-medium text-white/90">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── 2. Sticky Nav ────────────────────────────────────────────────────────────
function StickyNav({ visible }: { visible: boolean }) {
  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-md transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Left: product identity */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: C.greenLight }}
          >
            <Package size={16} style={{ color: C.green }} />
          </div>
          <span className="font-bold text-sm text-gray-900 hidden sm:block">
            Smart Portable Blender
          </span>
          <div className="flex items-center gap-1.5">
            <Stars count={5} size={12} />
            <span className="text-xs text-gray-400">(1,200+)</span>
          </div>
        </div>
        {/* Right: price + CTA */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-baseline gap-2">
            <span className="text-lg font-black" style={{ color: C.green }}>
              149 SAR
            </span>
            <span className="text-sm text-gray-400 line-through">249 SAR</span>
          </div>
          <button
            className="px-4 py-2 rounded-xl text-sm font-bold text-white flex items-center gap-1.5 transition-colors"
            style={{ background: C.amber }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = C.amberHover)
            }
            onMouseLeave={(e) => (e.currentTarget.style.background = C.amber)}
          >
            Order Now <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── 4. Social Proof Bar ──────────────────────────────────────────────────────
function SocialProofBar() {
  const stats: Stat[] = [
    {
      icon: <Star size={20} className="text-amber-400 fill-amber-400" />,
      value: "4.9 / 5",
      label: "Star Rating",
    },
    {
      icon: <Users size={20} className="text-white" />,
      value: "5,000+",
      label: "Happy Customers",
    },
    {
      icon: <Truck size={20} className="text-white" />,
      value: "Free",
      label: "KSA-Wide Delivery",
    },
    {
      icon: <Shield size={20} className="text-white" />,
      value: "30 Days",
      label: "Money-Back",
    },
  ];
  return (
    <section style={{ background: C.green }} className="py-7">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map(({ icon, value, label }) => (
            <div key={label} className="flex items-center gap-3 text-white">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(255,255,255,0.12)" }}
              >
                {icon}
              </div>
              <div>
                <div className="font-black text-xl leading-none">{value}</div>
                <div className="text-green-300 text-xs mt-0.5 font-medium">
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 5. Urgency Section ───────────────────────────────────────────────────────
function UrgencySection({ cd }: { cd: { h: string; m: string; s: string } }) {
  return (
    <section className="bg-amber-50 border-y border-amber-200 py-8">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Flame size={17} className="text-red-500" />
              <span className="text-xs font-black text-red-600 uppercase tracking-widest">
                Flash Sale — Limited Stock
              </span>
            </div>
            <h3 className="text-2xl font-black text-gray-900">
              This Price Expires When Timer Hits Zero
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Price returns to 249 SAR after the offer ends
            </p>
          </div>
          <div className="flex items-center gap-3">
            <TimeUnit value={cd.h} label="Hours" />
            <span className="text-3xl font-black text-gray-300 pb-5">:</span>
            <TimeUnit value={cd.m} label="Minutes" />
            <span className="text-3xl font-black text-gray-300 pb-5">:</span>
            <TimeUnit value={cd.s} label="Seconds" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 6. Modes Section ─────────────────────────────────────────────────────────
function ModesSection() {
  const [active, setActive] = useState(0);
  const mode = MODES[active];

  return (
    <section className="py-16 bg-white">
      <Section>
        {/* Header */}
        <div className="text-center mb-10">
          <Badge variant="green">
            <Sparkles size={11} />4 Smart Modes
          </Badge>
          <h2 className="text-3xl font-black mt-3" style={{ color: C.ink }}>
            One Blender. Every Need.
          </h2>
          <p className="text-gray-500 mt-2 max-w-lg mx-auto">
            A dedicated mode for every member of the family — from morning
            protein shakes to your baby&apos;s first puree.
          </p>
        </div>

        {/* Mode tab bar */}
        <div className="flex gap-2 justify-center mb-10 flex-wrap">
          {MODES.map((m, i) => (
            <button
              key={m.label}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border transition-all ${
                active === i
                  ? "text-white border-transparent shadow-md"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-400"
              }`}
              style={active === i ? { background: C.green } : {}}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </div>

        {/* Mode detail panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div>
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold border mb-4"
              style={{
                background: mode.lightBg,
                color: mode.accent,
                borderColor: mode.accent + "33",
              }}
            >
              {mode.icon} {mode.label} Mode
            </span>
            <h3 className="text-2xl font-black mb-3" style={{ color: C.ink }}>
              {mode.title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-base">
              {mode.desc}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                className="px-6 py-3 rounded-xl text-white font-bold flex items-center gap-2 transition-all"
                style={{ background: C.green }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = C.greenDark)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = C.green)
                }
              >
                Order Now <ArrowRight size={16} />
              </button>
              <span className="text-sm text-gray-400">
                149 SAR · Free Delivery
              </span>
            </div>
          </div>

          <Image
            src={mode.imagePath}
            alt={mode.title}
            width={384}
            height={384}
            className="w-full rounded-md aspect-auto"
          />
        </div>
      </Section>
    </section>
  );
}

// ─── 7. Benefits Section ──────────────────────────────────────────────────────
function BenefitsSection() {
  const benefits: Benefit[] = [
    {
      num: "01",
      icon: <Zap size={22} style={{ color: C.green }} />,
      tag: "Most Loved Feature",
      title: "Ultimate Portability — Built for Your Life",
      desc: "Ergonomic carry handle + leak-proof silicone seal means it goes everywhere you go. Gym bag, office desk, car cupholder, desert road trip. The 420ml capacity is exactly right for one full serving, perfectly measured.",
      imagePath: "/life-style-1.png",
    },
    {
      num: "02",
      icon: <Snowflake size={22} className="text-blue-500" />,
      tag: "Perfect for KSA Heat",
      title: "Ice Cold for 5+ Hours — Double Insulated",
      desc: "The double-wall stainless steel creates a thermal barrier that locks in coldness all day. Make your smoothie at 7 AM — it's still icy cold at noon. No more warm, watery drinks halfway through your day.",
      imagePath: "/life-style-2.png",
    },
    {
      num: "03",
      icon: <Zap size={22} className="text-amber-500" />,
      tag: "Pro-Grade Power",
      title: "12-Blade Motor — Professional Performance",
      desc: "Unlike cheap 4-blade plastic blenders, our 12 stainless steel blades pulverise frozen fruit, hard ice, fibrous vegetables, and protein powder in seconds. Consistently smooth results — no chunks, no excuses.",
      imagePath: "/life-style-3.png",
    },
    {
      num: "04",
      icon: <RefreshCw size={22} className="text-teal-500" />,
      tag: "Saves Minutes Every Day",
      title: "Auto Clean in 30 Seconds — Zero Effort",
      desc: "Press one button, add water. The motor self-rinses in 30 seconds. No disassembly, no scrubbing, no soaking overnight. For people with busy schedules who can't deal with a 10-minute post-blend cleanup.",
      imagePath: "/life-style-4.png",
    },
  ];

  return (
    <section className="py-16" style={{ background: C.bg }}>
      <Section>
        <div className="text-center mb-14">
          <Badge variant="green">
            <Leaf size={11} />
            Why It&apos;s Different
          </Badge>
          <h2 className="text-3xl font-black mt-3" style={{ color: C.ink }}>
            Built Around Your Life
          </h2>
        </div>

        <div className="space-y-16">
          {benefits.map((b, i) => (
            <div
              key={b.num}
              className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              {/* Text — reset direction for RTL layout trick */}
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="text-6xl font-black select-none"
                    style={{ color: "#EAEBE8" }}
                  >
                    {b.num}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                    {b.icon}
                  </div>
                  <Badge variant="gray">{b.tag}</Badge>
                </div>
                <h3
                  className="text-xl font-black mb-3"
                  style={{ color: C.ink }}
                >
                  {b.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{b.desc}</p>
              </div>

              {/* Image — reset direction */}
              <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                {/* ── REPLACE WITH real benefit image ── */}

                <Image
                  src={b.imagePath}
                  alt={b.title}
                  width={468}
                  height={263.25}
                  className="aspect-auto rounded-md"
                />

                {/* 468x263.25 */}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </section>
  );
}

// ─── 8. Mid-Page CTA Banner ───────────────────────────────────────────────────
function MidCTABanner() {
  return (
    <section style={{ background: C.green }} className="py-14">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <p className="text-green-300 text-xs font-black uppercase tracking-widest mb-2">
          Limited Time Offer
        </p>
        <h2 className="text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
          Ready to Transform Your Daily Routine?
        </h2>
        <p className="text-green-200 mb-7 max-w-md mx-auto">
          Join 5,000+ Saudi customers who start every day with a fresh, healthy
          blend.
        </p>
        <button
          className="px-10 py-4 rounded-2xl text-lg font-black text-white inline-flex items-center gap-3 transition-all shadow-2xl"
          style={{ background: C.amber }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = C.amberHover)
          }
          onMouseLeave={(e) => (e.currentTarget.style.background = C.amber)}
        >
          Order Now — 149 SAR <ArrowRight size={19} />
        </button>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-5 text-green-300 text-sm">
          <span className="flex items-center justify-center gap-1.5">
            <Check size={14} /> Cash on Delivery
          </span>
          <span className="flex items-center justify-center gap-1.5">
            <Check size={14} /> Free Shipping Across KSA
          </span>
          <span className="flex items-center justify-center gap-1.5">
            <Check size={14} /> 2–3 Day Delivery
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── 10. Comparison Table ─────────────────────────────────────────────────────
function ComparisonSection() {
  return (
    <section className="py-16" style={{ background: C.bg }}>
      <Section>
        <div className="text-center mb-10">
          <Badge variant="blue">How We Compare</Badge>
          <h2 className="text-3xl font-black mt-3" style={{ color: C.ink }}>
            This Blender vs. Ordinary Blenders
          </h2>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 px-5 text-left text-gray-500 font-semibold w-1/2">
                  Feature
                </th>
                <th
                  className="py-4 px-5 text-center font-bold w-1/4"
                  style={{ color: C.green, background: C.greenLight }}
                >
                  <div className="flex flex-col items-center leading-snug">
                    <span>This Blender</span>
                    <span className="text-xs font-semibold text-green-600 opacity-80">
                      149 SAR
                    </span>
                  </div>
                </th>
                <th className="py-4 px-5 text-center text-gray-400 font-semibold w-1/4">
                  Ordinary Blenders
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-gray-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/40"}`}
                >
                  <td className="py-3.5 px-5 text-gray-700">{row.feature}</td>
                  <td
                    className="py-3.5 px-5 text-center"
                    style={{ background: "rgba(232,244,239,0.4)" }}
                  >
                    <div className="flex justify-center">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ background: C.green }}
                      >
                        <Check
                          size={13}
                          className="text-white"
                          strokeWidth={3}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-center">
                    {row.theirs === false ? (
                      <div className="flex justify-center">
                        <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                          <X
                            size={13}
                            className="text-red-500"
                            strokeWidth={3}
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400 font-medium">
                        {row.theirs as string}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </section>
  );
}

// ─── 11. Guarantee Section ────────────────────────────────────────────────────
function GuaranteeSection() {
  const items: Guarantee[] = [
    {
      icon: <Shield size={28} />,
      iconColor: C.green,
      title: "30-Day Money-Back Guarantee",
      desc: "Not satisfied for any reason? Return it within 30 days for a full refund, no questions asked. Your purchase is completely risk-free.",
    },
    {
      icon: <Package size={28} />,
      iconColor: C.amber,
      title: "Cash on Delivery — No Card Needed",
      desc: "Order now and pay only when the blender arrives at your door. Available across all Saudi Arabia cities. Totally hassle-free.",
    },
    {
      icon: <Truck size={28} />,
      iconColor: "#2563EB",
      title: "Free Delivery in 2–3 Days",
      desc: "Free shipping to Riyadh, Jeddah, Dammam, Mecca, Medina, and every city in the Kingdom. Fully tracked, fast delivery.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <Section>
        <div className="text-center mb-10">
          <Badge variant="green">
            <Shield size={11} />
            Our Promise to You
          </Badge>
          <h2 className="text-3xl font-black mt-3" style={{ color: C.ink }}>
            Zero Risk. Pure Value.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map(({ icon, iconColor, title, desc }) => (
            <div
              key={title}
              className="text-center rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow"
              style={{ background: C.bg }}
            >
              <div
                className="w-16 h-16 rounded-2xl bg-white border border-gray-200 flex items-center justify-center mx-auto mb-5 shadow-sm"
                style={{ color: iconColor }}
              >
                {icon}
              </div>
              <h3 className="font-black text-gray-900 mb-2 text-base">
                {title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </section>
  );
}

// ─── 12. FAQ Section ──────────────────────────────────────────────────────────
function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16" style={{ background: C.bg }}>
      <div className="max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <Badge variant="gray">FAQs</Badge>
          <h2 className="text-3xl font-black mt-3" style={{ color: C.ink }}>
            Everything You Need to Know
          </h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 flex items-center justify-between text-left gap-4 hover:bg-gray-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-bold text-gray-900 text-sm md:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
                  style={{ color: open === i ? C.green : "#9CA3AF" }}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-5">
                  <div className="h-px bg-gray-100 mb-4" />
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 13. Final CTA ────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${C.greenDark} 0%, ${C.green} 100%)`,
      }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10 bg-white" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full opacity-10 bg-white" />

      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-7"
          style={{ background: "rgba(255,255,255,0.12)" }}
        >
          <Package size={38} className="text-white" />
        </div>
        <p className="text-green-300 text-xs font-black uppercase tracking-widest mb-2">
          Limited Time Offer
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-3 leading-tight">
          Order Now &<br />
          Get Free Delivery
        </h2>
        <p className="text-green-200 mb-2 text-lg">
          Smart Portable Blender · 4 Modes · 12 Blades · BPA-Free
        </p>
        <div className="flex items-baseline justify-center gap-3 mb-8">
          <span className="text-5xl font-black text-white">149 SAR</span>
          <span className="text-2xl text-green-400 line-through">249 SAR</span>
          <span className="bg-red-500 text-white text-sm font-bold px-2.5 py-1 rounded-lg">
            -40%
          </span>
        </div>
        <button
          className="px-10 py-5 rounded-2xl text-xl font-black text-white inline-flex items-center gap-3 transition-all"
          style={{
            background: C.amber,
            boxShadow: "0 16px 40px rgba(200,134,10,0.40)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = C.amberHover)
          }
          onMouseLeave={(e) => (e.currentTarget.style.background = C.amber)}
        >
          🛒 Add to Cart — Order Now
        </button>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6 text-green-300 text-sm">
          <span className="flex items-center justify-center gap-1.5">
            <Check size={14} /> Cash on Delivery
          </span>
          <span className="flex items-center justify-center gap-1.5">
            <Check size={14} /> Free Shipping — All KSA
          </span>
          <span className="flex items-center justify-center gap-1.5">
            <Check size={14} /> 30-Day Money-Back
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── 14. Footer ───────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-gray-950 py-8">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          © 2025 Smart Portable Blender — All rights reserved.
        </p>
        <p className="text-gray-600 text-xs mt-1">
          Cash on Delivery · Free Delivery Across KSA · 30-Day Returns ·
          BPA-Free Safe
        </p>
      </div>
    </footer>
  );
}

// ─── 15. Sticky Mobile CTA ────────────────────────────────────────────────────
function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200 px-3 py-3 flex items-center gap-3 shadow-2xl">
      <div>
        <div
          className="text-xl font-black leading-none"
          style={{ color: C.green }}
        >
          149 SAR
        </div>
        <div className="text-xs text-gray-400 line-through">249 SAR</div>
      </div>
      <button
        className="flex-1 py-3.5 rounded-xl text-white font-black text-sm flex items-center justify-center gap-2"
        style={{ background: C.amber }}
      >
        🛒 Order Now — Free Delivery
      </button>
    </div>
  );
}

// ─── Root Component ───────────────────────────────────────────────────────────
export default function App() {
  const cd = useCountdown(5 * 3600 + 47 * 60 + 12);
  const showStickyNav = useScrolled(600);

  return (
    <>
      {/* Global styles: font import + marquee keyframe */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; margin: 0; }
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>

      {/* ── Layout ── */}
      <AnnouncementBar />
      <StickyNav visible={showStickyNav} />

      <main>
        <HeroSection2 cd={cd} />
        {/* <HeroSection cd={cd} /> */}
        <SocialProofBar />
        <UrgencySection cd={cd} />
        <ModesSection />
        <BenefitsSection />
        <MidCTABanner />
        {/* <ReviewsSection /> */}
        <TestimonialsSection />
        <ComparisonSection />
        <GuaranteeSection />
        <FAQSection />
        <FinalCTA />
      </main>

      <Footer />

      {/* Mobile sticky order bar — hidden on md+ screens */}
      <StickyMobileCTA />

      {/* Bottom spacer so sticky bar doesn't cover content on mobile */}
      <div className="h-16 md:hidden" />
    </>
  );
}
