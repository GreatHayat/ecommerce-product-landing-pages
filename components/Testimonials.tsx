/**
 * TestimonialsSection
 * ─────────────────────────────────────────────────────────────────
 * Three-row infinite marquee of testimonial cards:
 *   Row 1  →  scrolls left   (30s cycle)
 *   Row 2  →  scrolls right  (36s cycle)
 *   Row 3  →  scrolls left   (42s cycle — slightly slower for depth)
 *
 * Each row pauses on hover so users can read comfortably.
 * Cards never distort regardless of text length (line-clamp: 3).
 *
 * Drop-in usage:
 *   import TestimonialsSection from "./TestimonialsSection";
 *   <TestimonialsSection />
 *
 * Customisation:
 *   • Edit ROW_1 / ROW_2 / ROW_3 arrays with your real reviews.
 *   • Adjust SPEEDS to taste — longer value = slower scroll.
 *   • CARD_WIDTH controls the pixel width of every card.
 * ─────────────────────────────────────────────────────────────────
 */
"use client";
import { useState } from "react";

// ─── Config ───────────────────────────────────────────────────────
const CARD_WIDTH = 272; // px — fixed card width
const CARD_GAP = 10; // px — gap between cards
const SPEEDS = [30, 36, 42]; // seconds per full cycle, per row

// Brand tokens (keep in sync with BlenderLandingPage.tsx)
const C = {
  green: "#0A5C44",
  greenLight: "#E8F4EF",
  ink: "#1A1A18",
};

// ─── Types ────────────────────────────────────────────────────────
interface Testimonial {
  name: string;
  city: string;
  text: string;
  avatarBg: string; // light tint for avatar circle background
  avatarFg: string; // darker shade for avatar initial text
}

// ─── Review Data ──────────────────────────────────────────────────
const ROW_1: Testimonial[] = [
  {
    name: "Fatima Al-Rashidi",
    city: "Riyadh",
    avatarBg: "#E8F4EF",
    avatarFg: "#065F46",
    text: "Perfect post-gym smoothie every morning. The ice crush mode handles frozen berries without any effort. Auto-clean in 30 seconds is not a gimmick — it genuinely works every single time.",
  },
  {
    name: "Mohammed Al-Zahrani",
    city: "Jeddah",
    avatarBg: "#FEF3C7",
    avatarFg: "#92400E",
    text: "Bought for baby food and it exceeded all expectations. The baby mode blends silky smooth purees my daughter loves. The BPA-free design gives complete peace of mind every single day.",
  },
  {
    name: "Nora Al-Otaibi",
    city: "Dammam",
    avatarBg: "#DBEAFE",
    avatarFg: "#1E3A8A",
    text: "Take it to the office every day. My smoothie is still icy cold 5 hours later sitting in a hot building. Absolutely incredible cold retention — nothing else I've used comes close.",
  },
  {
    name: "Abdullah Al-Harbi",
    city: "Riyadh",
    avatarBg: "#FCE7F3",
    avatarFg: "#831843",
    text: "The 12-blade motor crushes ice exactly like a restaurant blender. I make icy drinks for the whole family after Friday prayer. Everyone keeps asking where I bought this.",
  },
  {
    name: "Sara Al-Shamsi",
    city: "Mecca",
    avatarBg: "#CCFBF1",
    avatarFg: "#134E4A",
    text: "Traveled with it to three countries. Fits perfectly in my carry-on and never leaked once. Tested it upside down in my bag — the silicone seal is completely leak-proof.",
  },
  {
    name: "Khalid Al-Mutairi",
    city: "Medina",
    avatarBg: "#EEEDFE",
    avatarFg: "#3C3489",
    text: "Could not believe a portable blender could perform this well. Fast delivery and beautiful packaging. Worth every single riyal and more. Highly recommend to everyone.",
  },
];

const ROW_2: Testimonial[] = [
  {
    name: "Layla Al-Qahtani",
    city: "Riyadh",
    avatarBg: "#FCE7F3",
    avatarFg: "#831843",
    text: "My 8-month-old's first solid food was made in this blender. The baby mode is incredibly gentle — perfect smooth texture every time. So grateful for something this safe and easy.",
  },
  {
    name: "Omar Al-Shehri",
    city: "Jeddah",
    avatarBg: "#E8F4EF",
    avatarFg: "#065F46",
    text: "As a personal trainer I recommend this to all my clients. Protein shakes in under 30 seconds and the cleaning is instant. It completely changed how I start every single morning.",
  },
  {
    name: "Reem Al-Anazi",
    city: "Al Khobar",
    avatarBg: "#CCFBF1",
    avatarFg: "#134E4A",
    text: "The auto-clean transformed my morning routine. I used to dread washing blenders. Now I press one button and it's spotless while I get dressed. Genuinely life-changing.",
  },
  {
    name: "Tariq Al-Ghamdi",
    city: "Riyadh",
    avatarBg: "#DBEAFE",
    avatarFg: "#1E3A8A",
    text: "Summer in KSA is brutal. This blender keeps my drinks cold for my entire work day. Icy at 7 AM, still perfectly cold at 1 PM. The insulation is truly impressive engineering.",
  },
  {
    name: "Hana Al-Otaibi",
    city: "Jeddah",
    avatarBg: "#FEF3C7",
    avatarFg: "#92400E",
    text: "Sits on my desk at work every single day. All my colleagues want one now after watching me use it. The LED display looks so premium. Makes the best smoothies I've ever had.",
  },
  {
    name: "Aisha Al-Dossari",
    city: "Dammam",
    avatarBg: "#EEEDFE",
    avatarFg: "#3C3489",
    text: "Made fresh juices for my whole family of 5 during Ramadan. The juice mode extracts every bit of flavour. No waste, no mess, incredibly fast. Used it three times daily the entire month.",
  },
];

const ROW_3: Testimonial[] = [
  {
    name: "Yasser Al-Rashid",
    city: "Riyadh",
    avatarBg: "#E8F4EF",
    avatarFg: "#065F46",
    text: "Replaced my expensive countertop blender with this. Does everything that one did and more — and fits in my gym bag. The value for the price is honestly unbelievable.",
  },
  {
    name: "Mona Al-Saud",
    city: "Jeddah",
    avatarBg: "#FCE7F3",
    avatarFg: "#831843",
    text: "Stainless steel makes me feel completely safe using it for my toddler. No BPA, nothing plastic touching the food. As a mother that safety is everything, and it performs beautifully.",
  },
  {
    name: "Faisal Al-Maliki",
    city: "Riyadh",
    avatarBg: "#FEF3C7",
    avatarFg: "#92400E",
    text: "Took it on a 4-day road trip across the Kingdom. Fresh smoothies at rest stops, icy water all day in Tabuk. An absolute travel essential for any Saudi driver on the road.",
  },
  {
    name: "Noura Al-Harbi",
    city: "Dammam",
    avatarBg: "#CCFBF1",
    avatarFg: "#134E4A",
    text: "Part of my weight loss journey now. I make a green smoothie every single morning. Easy to use, easy to clean, keeps me perfectly consistent. Lost 8kg so far and still going.",
  },
  {
    name: "Bandar Al-Shammari",
    city: "Riyadh",
    avatarBg: "#DBEAFE",
    avatarFg: "#1E3A8A",
    text: "Bought as a gift for my sister. She called me that same evening to say it's the best gift she's ever received. Now I'm buying one for myself too. Truly outstanding product.",
  },
  {
    name: "Dana Al-Qahtani",
    city: "Jeddah",
    avatarBg: "#EEEDFE",
    avatarFg: "#3C3489",
    text: "I use all 4 modes every day. Juice for breakfast, baby food for my daughter, ice crush for afternoon drinks, auto-clean after every use. This product genuinely does everything.",
  },
];

// ─── Sub-components ───────────────────────────────────────────────

/** Compact five-star row */
function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#F59E0B">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

/** Verified badge with green dot */
function VerifiedBadge() {
  return (
    <div className="flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0">
        <svg width="6" height="6" viewBox="0 0 10 10">
          <polyline
            points="1.5,5 4,8 8.5,2"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      Verified
    </div>
  );
}

/** Single testimonial card — fixed width, 3-line clamp on quote */
function TestimonialCard({ t }: { t: Testimonial }) {
  // Build initials from first two words of name
  const initials = t.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      className="shrink-0 bg-white rounded-xl border border-gray-100 p-4 hover:border-gray-200 transition-colors"
      style={{ width: CARD_WIDTH }}
    >
      {/* Stars + verified */}
      <div className="flex items-center justify-between mb-2.5">
        <Stars />
        <VerifiedBadge />
      </div>

      {/* Quote — clamped to 3 lines */}
      <p
        className="text-gray-500 text-xs leading-relaxed mb-3"
        style={{
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        &ldquo;{t.text}&rdquo;
      </p>

      {/* Reviewer footer */}
      <div className="flex items-center gap-2.5 pt-3 border-t border-gray-100">
        {/* Avatar circle */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0"
          style={{ background: t.avatarBg, color: t.avatarFg }}
        >
          {initials}
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-900 leading-tight">
            {t.name}
          </p>
          <p className="text-[11px] text-gray-400 mt-0.5 flex items-center gap-1">
            {t.city}
            <span className="inline-block w-1 h-1 rounded-full bg-gray-300" />
            KSA
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Marquee Row ──────────────────────────────────────────────────
type Direction = "left" | "right";

const ANIM_NAMES: Record<Direction, string> = {
  left: "testimonial-scroll-left",
  right: "testimonial-scroll-right",
};

function MarqueeRow({
  data,
  direction,
  speed,
}: {
  data: Testimonial[];
  direction: Direction;
  speed: number;
}) {
  const [paused, setPaused] = useState(false);
  // Double the array so the loop is seamless (-50% = exactly one full set)
  const doubled = [...data, ...data];

  return (
    <div
      className="overflow-hidden mb-2.5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex"
        style={{
          gap: `${CARD_GAP}px`,
          width: "max-content",
          animationName: ANIM_NAMES[direction],
          animationDuration: `${speed}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

// ─── Section Header ───────────────────────────────────────────────
function SectionHeader() {
  return (
    <div className="text-center mb-10 px-4">
      {/* Badge */}
      <div
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-3 border"
        style={{
          background: C.greenLight,
          color: C.green,
          borderColor: `${C.green}33`,
        }}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill={C.green}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
        Verified Customer Reviews
      </div>

      <h2 className="text-3xl font-black mb-2" style={{ color: C.ink }}>
        What Saudi Customers Are Saying
      </h2>
      <p className="text-gray-500 mb-3">5,000+ happy customers across KSA</p>

      {/* Aggregate rating */}
      <div className="flex items-center justify-center gap-2">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="#F59E0B"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
        <span className="font-black text-gray-900 text-base">4.9 / 5</span>
        <span className="text-gray-400 text-sm">· 1,200+ verified reviews</span>
      </div>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────
export default function TestimonialsSection() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      {/*
       * CSS keyframes are injected here so the component is self-contained.
       * If you are using a CSS-in-JS solution or global stylesheet,
       * move these keyframes there and remove this <style> tag.
       */}
      <style>{`
        @keyframes testimonial-scroll-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes testimonial-scroll-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>

      <SectionHeader />

      {/* Row 1 — left, 30 s */}
      <MarqueeRow data={ROW_1} direction="left" speed={SPEEDS[0]} />

      {/* Row 2 — right, 36 s */}
      <MarqueeRow data={ROW_2} direction="right" speed={SPEEDS[1]} />

      {/* Row 3 — left, 42 s (slightly slower — visual depth) */}
      <MarqueeRow data={ROW_3} direction="left" speed={SPEEDS[2]} />
    </section>
  );
}

// ─── 9. Reviews Section ───────────────────────────────────────────────────────
// function ReviewsSection() {
//   return (
//     <section className="py-16 bg-white">
//       <Section>
//         {/* Header */}
//         <div className="text-center mb-10">
//           <Badge variant="amber">
//             <Star size={11} className="fill-amber-500" /> Verified Reviews
//           </Badge>
//           <h2 className="text-3xl font-black mt-3" style={{ color: C.ink }}>
//             What Saudi Customers Are Saying
//           </h2>
//           <div className="flex items-center justify-center gap-2.5 mt-3">
//             <Stars count={5} size={18} />
//             <span className="font-bold text-gray-800">
//               4.9 / 5 from 1,200+ reviews
//             </span>
//           </div>
//         </div>

//         {/* Review cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//           {REVIEWS.map((r, i) => (
//             <div
//               key={i}
//               className="rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow"
//               style={{ background: C.bg }}
//             >
//               <div className="flex items-center justify-between mb-3">
//                 <Stars count={r.rating} />
//                 <span className="text-[11px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
//                   ✓ Verified
//                 </span>
//               </div>
//               <p className="text-gray-600 text-sm leading-relaxed mb-5">
//                 &quot;{r.text}&quot;
//               </p>
//               <div className="flex items-center gap-3">
//                 {/* Avatar */}
//                 <div
//                   className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
//                   style={{ background: C.greenLight }}
//                 >
//                   <span
//                     className="text-sm font-black"
//                     style={{ color: C.green }}
//                   >
//                     {r.name.charAt(0)}
//                   </span>
//                 </div>
//                 <div>
//                   <p className="font-bold text-sm text-gray-900">{r.name}</p>
//                   <p className="text-[11px] text-gray-400 flex items-center gap-1">
//                     <MapPin size={10} />
//                     {r.city} · {r.date}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </Section>
//     </section>
//   );
// }
