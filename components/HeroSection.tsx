/**
 * HeroSection — Drop-in replacement for BlenderLandingPage.tsx
 *
 * Changes from original:
 *  ✦ Image gallery locked to 384 × 384 px — images never distort (object-contain)
 *  ✦ Smooth cross-fade auto-slider (3.5 s interval, pauses on hover)
 *  ✦ Thin auto-advance progress bar at bottom of main image
 *  ✦ Clickable thumbnail strip — active thumb highlighted with green ring
 *  ✦ Thumbnail images also use object-contain so they stay undistorted
 *  ✦ Prev / Next arrow buttons on main image for manual control
 *
 * ── How to replace placeholder images ───────────────────────────────────────
 *  In the GALLERY_IMAGES array below, set the `src` field:
 *
 *    { src: "/images/blender-front.png", label: "Front View" }
 *
 *  The <GalleryImage> component will render a real <img> automatically.
 *  Keep label + thumb consistent — thumb src can be the same file (browser caches it).
 * ─────────────────────────────────────────────────────────────────────────────
 */
"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  Shield,
  Truck,
  RefreshCw,
  Package,
  Flame,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import Image from "next/image";

// ─── Brand tokens (keep in sync with BlenderLandingPage.tsx) ─────────────────
const C = {
  green: "#0A5C44",
  greenLight: "#E8F4EF",
  greenDark: "#073D2E",
  amber: "#C8860A",
  amberHover: "#B07208",
  bg: "#FAFAF7",
  ink: "#1A1A18",
};

// ─── Gallery image data ───────────────────────────────────────────────────────
// Replace `src: null` with real paths, e.g. src: "/images/blender-front.webp"
interface GallerySlide {
  src: string | null; // null = show placeholder
  label: string; // Used as alt text + thumbnail caption
  thumb: string | null; // Thumbnail src — can be same as src (cached)
}

const GALLERY_IMAGES: GallerySlide[] = [
  { src: "/image-1.png", label: "Front View", thumb: "/image-1.png" },
  { src: "/hero-image-1.png", label: "Side View", thumb: "/hero-image-1.png" },
  {
    src: "/hero-image-2.png",
    label: "LED Display",
    thumb: "/hero-image-2.png",
  },
  { src: "/hero-image-3.png", label: "Lid & Seal", thumb: "/hero-image-3.png" },
];

const SLIDE_DURATION_MS = 3500; // auto-advance interval

// ─── Sub-components ───────────────────────────────────────────────────────────

/** 384 × 384 main image — either real <img> or styled placeholder */
function GalleryImage({
  slide,
  active,
}: {
  slide: GallerySlide;
  active: boolean;
}) {
  return (
    <div
      // Cross-fade via opacity — all slides are stacked absolutely
      className="absolute inset-0 transition-opacity duration-500 ease-in-out flex items-center justify-center"
      style={{
        opacity: active ? 1 : 0,
        pointerEvents: active ? "auto" : "none",
      }}
      aria-hidden={!active}
    >
      {slide.src ? (
        <Image
          src={slide.src}
          alt={slide.label}
          draggable={false}
          width={384}
          height={384}
          style={{
            objectFit: "contain", // ← never squish or crop
            objectPosition: "center",
            display: "block",
            userSelect: "none",
          }}
        />
      ) : (
        /* ── Placeholder — remove once real images are added ── */
        <div className="flex flex-col items-center justify-center gap-3 w-full h-full">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{ background: C.greenLight }}
          >
            <Package size={34} style={{ color: C.green }} />
          </div>
          <span className="text-sm font-semibold text-gray-400">
            {slide.label}
          </span>
          <span className="text-xs text-gray-300">
            Replace with product image
          </span>
        </div>
      )}
    </div>
  );
}

/** Single thumbnail button */
function Thumbnail({
  slide,
  active,
  onClick,
}: {
  slide: GallerySlide;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={`View ${slide.label}`}
      className="relative shrink-0 rounded-xl overflow-hidden transition-all duration-200 focus:outline-none group"
      style={{
        width: 64,
        height: 64,
        border: active ? `2.5px solid ${C.green}` : "2.5px solid transparent",
        background: active ? C.greenLight : "#F3F4F2",
        boxShadow: active ? `0 0 0 3px ${C.greenLight}` : "none",
      }}
    >
      {slide.thumb ? (
        <Image
          src={slide.thumb}
          alt={slide.label}
          width={64}
          height={64}
          style={{
            objectFit: "contain", // ← thumbnails also never distort
            objectPosition: "center",
            display: "block",
          }}
        />
      ) : (
        /* Placeholder thumb */
        <div className="w-full h-full flex flex-col items-center justify-center gap-0.5 p-1">
          <Package size={18} style={{ color: active ? C.green : "#CBD5CB" }} />
          <span
            className="text-[9px] font-semibold text-center leading-tight line-clamp-2"
            style={{ color: active ? C.green : "#9CA3AF" }}
          >
            {slide.label}
          </span>
        </div>
      )}

      {/* Active dot indicator */}
      {active && (
        <span
          className="absolute bottom-1 right-1 w-2 h-2 rounded-full"
          style={{ background: C.green }}
        />
      )}
    </button>
  );
}

/** Primitive helpers ── keep in sync with BlenderLandingPage.tsx */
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

function Badge({
  children,
  variant = "green",
}: {
  children: React.ReactNode;
  variant?: "green" | "red";
}) {
  const cls = {
    green: `bg-[${C.greenLight}] border border-[${C.green}]/20`,
    red: "bg-red-50 border border-red-200",
  };
  const textCls = { green: `text-[${C.green}]`, red: "text-red-700" };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${cls[variant]} ${textCls[variant]}`}
      style={
        variant === "green"
          ? {
              background: C.greenLight,
              color: C.green,
              borderColor: `${C.green}33`,
            }
          : {}
      }
    >
      {children}
    </span>
  );
}

// ─── Image Gallery (the new part) ────────────────────────────────────────────
function ProductGallery() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // progress 0 → 100 over SLIDE_DURATION_MS
  const [progress, setProgress] = useState(0);

  const total = GALLERY_IMAGES.length;
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const slideRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    setActive(index);
    setProgress(0);
  }, []);

  const next = useCallback(
    () => goTo((active + 1) % total),
    [active, total, goTo],
  );
  const prev = useCallback(
    () => goTo((active - 1 + total) % total),
    [active, total, goTo],
  );

  // ── Auto-advance ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (paused) return;

    // Progress bar ticks every 50 ms → 70 ticks to fill (3500 ms)
    const TICK = 50;
    const STEPS = SLIDE_DURATION_MS / TICK;

    progressRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 0;
        return p + 100 / STEPS;
      });
    }, TICK);

    slideRef.current = setInterval(() => {
      setActive((a) => (a + 1) % total);
      setProgress(0);
    }, SLIDE_DURATION_MS);

    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
      if (slideRef.current) clearInterval(slideRef.current);
    };
  }, [paused, active, total]);

  return (
    <div className="relative bg-white rounded-3xl p-5 shadow-xl border border-gray-100">
      {/* ── Floating badge stack ── */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
        <Badge variant="red">
          <Flame size={11} />
          40% OFF Today
        </Badge>
        <Badge variant="green">
          <Shield size={11} />
          BPA-Free
        </Badge>
      </div>

      {/* ── Main 384 × 384 stage ── */}
      <div
        className="relative mx-auto rounded-2xl overflow-hidden"
        style={{
          width: 384,
          height: 384,
          background: "#F7F8F6", // neutral tint behind object-contain images
          maxWidth: "100%",
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Stacked cross-fade slides */}
        {GALLERY_IMAGES.map((slide, i) => (
          <GalleryImage key={i} slide={slide} active={i === active} />
        ))}

        {/* ── Prev arrow ── */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/90 border border-gray-200 shadow-sm flex items-center justify-center hover:bg-white hover:shadow-md transition-all"
          aria-label="Previous image"
        >
          <ChevronLeft size={15} style={{ color: C.ink }} />
        </button>

        {/* ── Next arrow ── */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-8 h-8 rounded-full bg-white/90 border border-gray-200 shadow-sm flex items-center justify-center hover:bg-white hover:shadow-md transition-all"
          aria-label="Next image"
        >
          <ChevronRight size={15} style={{ color: C.ink }} />
        </button>

        {/* ── Auto-advance progress bar ── */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5"
          style={{ background: `${C.green}22` }}
        >
          <div
            className="h-full transition-none"
            style={{
              width: `${progress}%`,
              background: C.green,
              transition: paused ? "none" : "width 50ms linear",
            }}
          />
        </div>
      </div>

      {/* ── Dot indicators + slide counter ── */}
      <div className="flex items-center justify-between mt-3 px-1">
        <div className="flex gap-1.5">
          {GALLERY_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? 20 : 6,
                height: 6,
                background: i === active ? C.green : "#D1D5DB",
              }}
            />
          ))}
        </div>
        <span className="text-[11px] text-gray-400 font-medium tabular-nums">
          {active + 1} / {total}
        </span>
      </div>

      {/* ── Thumbnail strip ── */}
      <div className="flex gap-2 mt-3 justify-center flex-wrap">
        {GALLERY_IMAGES.map((slide, i) => (
          <Thumbnail
            key={i}
            slide={slide}
            active={i === active}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}

// ─── HeroSection (full drop-in replacement) ───────────────────────────────────
export function HeroSection2({
  cd,
}: {
  cd: { h: string; m: string; s: string };
}) {
  return (
    <section style={{ background: C.bg }} className="pt-6 pb-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* ── LEFT: Gallery ── */}
          <div className="relative">
            <ProductGallery />

            {/* Floating "Stays Cold" bubble */}
            <div
              className="absolute -bottom-4 -right-4 rounded-2xl px-4 py-2.5 shadow-xl text-white z-10"
              style={{ background: C.green }}
            >
              <div className="text-[11px] font-semibold opacity-70 uppercase tracking-wide">
                Stays Cold
              </div>
              <div className="text-xl font-black leading-tight">5+ Hours</div>
            </div>
          </div>

          {/* ── RIGHT: Offer & CTA ── */}
          <div className="flex flex-col gap-5 lg:pt-2">
            {/* Live urgency pill */}
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5 w-fit">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-bold text-amber-800">
                ⏰ Offer ends in {cd.h}:{cd.m}:{cd.s}
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1
                className="text-3xl md:text-4xl font-black leading-tight"
                style={{ color: C.ink }}
              >
                Healthy Smoothies,{" "}
                <span style={{ color: C.green }}>Anywhere You Go</span>
              </h1>
              <p className="mt-2.5 text-gray-500 leading-relaxed">
                Smart 4-mode portable blender — perfect for the gym, office,
                baby food, and icy drinks across KSA.
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2.5">
              <Stars count={5} size={17} />
              <span className="font-bold text-gray-800 text-sm">4.9 / 5</span>
              <span className="text-gray-400 text-sm">
                · 1,200+ verified reviews
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black" style={{ color: C.green }}>
                149 SAR
              </span>
              <span className="text-xl text-gray-400 line-through">
                249 SAR
              </span>
              <span className="bg-red-100 text-red-700 text-sm font-bold px-2.5 py-0.5 rounded-lg">
                Save 100 SAR
              </span>
            </div>

            {/* Key features checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                "4 Smart Blending Modes",
                "12-Blade Stainless Motor",
                "420ml Double-Insulated Vessel",
                "Auto Clean in Just 30 Seconds",
              ].map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <CheckCircle
                    size={15}
                    style={{ color: C.green }}
                    className="shrink-0"
                  />
                  <span className="text-sm text-gray-700">{f}</span>
                </div>
              ))}
            </div>

            {/* Stock bar */}
            <div className="bg-white rounded-xl p-3.5 border border-gray-200 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700">
                  Stock Availability
                </span>
                <span className="text-sm font-bold text-red-600 flex items-center gap-1">
                  <Flame size={13} /> Only 23 left!
                </span>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: "77%",
                    background: "linear-gradient(90deg, #f87171, #dc2626)",
                  }}
                />
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5">
                77% sold — order before it&apos;s gone
              </p>
            </div>

            {/* Primary CTA */}
            <button
              className="w-full py-4 rounded-2xl text-lg font-black text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              style={{
                background: C.amber,
                boxShadow: "0 8px 24px rgba(200,134,10,0.30)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = C.amberHover)
              }
              onMouseLeave={(e) => (e.currentTarget.style.background = C.amber)}
            >
              🛒 Order Now — Free Delivery
            </button>

            {/* Trust trio */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: <Package size={15} />, label: "Cash on Delivery" },
                { icon: <Truck size={15} />, label: "Free KSA Shipping" },
                { icon: <RefreshCw size={15} />, label: "30-Day Returns" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 rounded-xl p-2.5 border border-gray-100"
                  style={{ background: "#F5F6F4" }}
                >
                  <div style={{ color: C.green }}>{icon}</div>
                  <span className="text-[11px] text-gray-600 font-medium text-center leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Payment logos */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-gray-400">Pay with:</span>
              {["Mada", "STC Pay", "Apple Pay", "Tabby", "Tamara"].map((p) => (
                <span
                  key={p}
                  className="bg-gray-100 border border-gray-200 text-gray-600 text-[11px] font-semibold px-2.5 py-1 rounded-md"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection2;
