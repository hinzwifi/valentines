"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

/* ─── helpers ──────────────────────────────────────────── */
function getTimeTogether() {
  const start = new Date(2023, 8, 20); // Sep 20 2023
  const now = new Date();
  const diff = now.getTime() - start.getTime();
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  const totalHours = days * 24 + hours;
  const totalMinutes = totalHours * 60 + minutes;
  return { days, hours, minutes, seconds, totalHours, totalMinutes };
}

function getValentineCountdown() {
  const now = new Date();
  const year =
    now.getMonth() >= 2 || (now.getMonth() === 1 && now.getDate() > 14)
      ? now.getFullYear() + 1
      : now.getFullYear();
  const vDay = new Date(year, 1, 14);
  const diff = vDay.getTime() - now.getTime();
  if (diff <= 0) return null;
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  return { days, hours };
}

/* total slides:
   0 = "A surprise for Elle"
   1 = days/hours/minutes counter + probability fun fact
   2 = "Will you be my Valentine?" yes/no question
   3 = "she said yes!" celebration (with mirrored bouquets)
   4 = love letter
   5 = forever & always finale
*/
const TOTAL_SLIDES = 6;

/* ─── component ────────────────────────────────────────── */
export default function Home() {
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  // live clock
  const [time, setTime] = useState(getTimeTogether());
  useEffect(() => {
    const t = setInterval(() => setTime(getTimeTogether()), 1000);
    return () => clearInterval(t);
  }, []);

  // question
  const [noPos, setNoPos] = useState<{ top: string; left: string } | null>(
    null,
  );
  const [confetti, setConfetti] = useState<
    { id: number; x: number; dur: number; delay: number }[]
  >([]);

  // letter
  const [typedText, setTypedText] = useState("");

  const countdown = getValentineCountdown();

  /* ── navigation ──────────────────────────────────────── */
  const goNext = useCallback(() => {
    setDirection("next");
    setSlide((s) => Math.min(s + 1, TOTAL_SLIDES - 1));
  }, []);

  const goPrev = useCallback(() => {
    setDirection("prev");
    setSlide((s) => Math.max(s - 1, 0));
  }, []);

  /* ── floating hearts bg ──────────────────────────────── */
  const [hearts, setHearts] = useState<
    { id: number; left: number; dur: number; delay: number; size: number }[]
  >([]);
  useEffect(() => {
    const h = Array.from({ length: 45 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      dur: 6 + Math.random() * 16,
      delay: Math.random() * 12,
      size: 0.6 + Math.random() * 1.4,
    }));
    setHearts(h);
  }, []);

  /* ── no button dodge ─────────────────────────────────── */
  const dodgeNo = () => {
    setNoPos({
      top: `${Math.random() * 70 + 10}%`,
      left: `${Math.random() * 70 + 10}%`,
    });
  };

  /* ── yes handler ─────────────────────────────────────── */
  const handleYes = () => {
    const c = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      dur: 2 + Math.random() * 2,
      delay: Math.random() * 0.8,
    }));
    setConfetti(c);
    setTimeout(() => {
      setDirection("next");
      setSlide(3); // jump to "she said yes" slide
    }, 600);
    setTimeout(() => setConfetti([]), 4000);
  };

  /* ── typewriter for the letter ───────────────────────── */
  const LETTER = `Happy valentines my love love mwa mwa I love you so so very very much I am so so glad and very blessed to have you as my love love of my life. Thank you my love love for choosing me. You are my favorite notification, you always make me smile like an idiot whenever we talk. I am so so in love with you. I love you so so much my love love. I would love to be by your side as we grow older and see our dreams become reality and our love blossom day by day. Thank you love love for loving me and chibi boi. I am always here for you and I love you so so very much my love love. You always light up my day and always give me the strength always. i love you so so much my love love I promise to always be here for you no matter what comes in our way I love you so so much and you mean everything to me.  I never stop thinking how blessed I am whenever I see your smile. I love your smile your angelic and soothing voice I love your smell I love looking at you whenever you play I love hearing you play I love seeing you play flag football I love seeing you bake I love looking at you. If one day I may lose my eyesight, I promise you that you would be etched in my eyes as a reminder that you always give me the sight to see this world. I love you so so very much my love love. To another year mwa mwa `;

  useEffect(() => {
    if (slide !== 4) return;
    let i = 0;
    setTypedText("");
    const id = setInterval(() => {
      i++;
      setTypedText(LETTER.slice(0, i));
      if (i >= LETTER.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slide]);

  /* ── probability fun fact ────────────────────────────── */
  const worldPop = 8_000_000_000;
  const oddsText = `The probability of meeting you out of ${(worldPop / 1_000_000_000).toFixed(0)} billion people on Earth is about 0.0000000125% — and yet here we are. The universe really said "these two" 💫`;

  /* ── slide content ───────────────────────────────────── */
  const animClass =
    direction === "next" ? "slide-enter-next" : "slide-enter-prev";

  /* ── render ──────────────────────────────────────────── */
  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* floating hearts bg */}
      {hearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: `${h.left}%`,
            animationDuration: `${h.dur}s`,
            animationDelay: `${h.delay}s`,
            fontSize: `${h.size}rem`,
          }}
        >
          {["💜", "💗", "🤍", "💕", "🩷", "✨", "🦋", "💫"][h.id % 8]}
        </span>
      ))}

      {/* countdown pill */}
      {countdown && (
        <div className="fixed top-4 right-4 countdown-pill z-10">
          💜 {countdown.days}d {countdown.hours}h to Valentine&apos;s
        </div>
      )}

      {/* slide dots indicator */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {Array.from({ length: TOTAL_SLIDES }, (_, i) => (
          <div
            key={i}
            className="slide-dot"
            style={{
              background:
                i === slide ? "var(--kuromi-pink)" : "rgba(155,89,182,0.3)",
              transform: i === slide ? "scale(1.4)" : "scale(1)",
            }}
          />
        ))}
      </div>

      {/* confetti (global) */}
      {confetti.map((c) => (
        <span
          key={c.id}
          className="confetti-heart"
          style={{
            left: `${c.x}%`,
            animationDuration: `${c.dur}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          {["💜", "💗", "🩷", "✨", "💕", "🤍"][c.id % 6]}
        </span>
      ))}

      {/* ════════════════════════════════════════════════ */}
      {/* SLIDE 0 — "A surprise for Elle"                 */}
      {/* ════════════════════════════════════════════════ */}
      {slide === 0 && (
        <div key="s0" className={`slide-wrapper ${animClass}`}>
          <p
            className="text-sm tracking-widest uppercase"
            style={{ color: "var(--kuromi-light)", letterSpacing: "0.25em" }}
          >
            A surprise for
          </p>

          <h1
            className="text-6xl md:text-8xl text-center font-bold"
            style={{
              fontFamily: "var(--font-dancing), cursive",
              color: "var(--kuromi-pink)",
            }}
          >
            My love love of my life
          </h1>

          <p
            className="text-sm mt-1"
            style={{ color: "var(--kuromi-light)", opacity: 0.6 }}
          >
            tap next to begin 💜
          </p>

          <button className="btn-next mt-6" onClick={goNext}>
            Next 💜 →
          </button>
        </div>
      )}

      {/* ════════════════════════════════════════════════ */}
      {/* SLIDE 1 — Days / Hours / Minutes + Fun Fact     */}
      {/* ════════════════════════════════════════════════ */}
      {slide === 1 && (
        <div key="s1" className={`slide-wrapper ${animClass}`}>
          <p
            className="text-sm tracking-widest uppercase mb-2"
            style={{ color: "var(--kuromi-light)" }}
          >
            We&apos;ve been together for
          </p>

          {/* live counter */}
          <div className="flex gap-3 md:gap-5 flex-wrap justify-center">
            {[
              { value: time.days, label: "days" },
              { value: time.hours, label: "hours" },
              { value: time.minutes, label: "minutes" },
              { value: time.seconds, label: "seconds" },
            ].map((item) => (
              <div key={item.label} className="time-block">
                <span className="time-value">{item.value}</span>
                <span className="time-label">{item.label}</span>
              </div>
            ))}
          </div>

          {/* totals */}
          <div
            className="flex flex-col items-center gap-1 mt-4"
            style={{ color: "var(--kuromi-light)", opacity: 0.7 }}
          >
            <span className="text-xs">
              That&apos;s {time.totalHours.toLocaleString()} hours &middot;{" "}
              {time.totalMinutes.toLocaleString()} minutes of loving you
            </span>
          </div>

          {/* probability fun fact */}
          <div className="fun-fact-card mt-6">
            <p
              className="text-xs font-semibold mb-2"
              style={{ color: "var(--kuromi-pink)" }}
            >
              🎲 Fun Fact
            </p>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--kuromi-light)" }}
            >
              {oddsText}
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <button className="btn-back" onClick={goPrev}>
              ← Back
            </button>
            <button className="btn-next" onClick={goNext}>
              Next 💜 →
            </button>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════ */}
      {/* SLIDE 2 — Will you be my Valentine?              */}
      {/* ════════════════════════════════════════════════ */}
      {slide === 2 && (
        <div key="s2" className={`slide-wrapper ${animClass}`}>
          <h2
            className="text-4xl md:text-5xl font-bold text-center"
            style={{
              fontFamily: "var(--font-dancing), cursive",
              color: "var(--kuromi-pink)",
            }}
          >
            Will you be my Valentine?
          </h2>

          <p
            className="text-base text-center max-w-xs"
            style={{ color: "var(--kuromi-light)" }}
          >
            Choose wisely my love love hehe 💜
          </p>

          <div className="flex gap-6 items-center mt-2">
            <button className="btn-yes" onClick={handleYes}>
              💜 Yes! 💜
            </button>
          </div>

          {/* no button */}
          <button
            className="btn-no"
            style={
              noPos
                ? {
                    position: "fixed",
                    top: noPos.top,
                    left: noPos.left,
                    zIndex: 50,
                    transition: "all 0.15s ease",
                  }
                : {}
            }
            onMouseEnter={dodgeNo}
            onClick={dodgeNo}
          >
            No 🥺
          </button>

          <button className="btn-back mt-4" onClick={goPrev}>
            ← Back
          </button>
        </div>
      )}

      {/* ════════════════════════════════════════════════ */}
      {/* SLIDE 3 — She said yes!! 🎉 + Mirrored Bouquets */}
      {/* ════════════════════════════════════════════════ */}
      {slide === 3 && (
        <div
          key="s3"
          className={`slide-wrapper celebration-slide ${animClass}`}
        >
          {/* left bouquet - Added style to pull it further left */}
          <img
            src="/bouquet.jpg"
            alt="Bouquet"
            className="bouquet-img bouquet-left"
            style={{ left: "-50px" }}
          />

          {/* right bouquet (mirrored) - Added style to pull it further right */}
          <img
            src="/bouquet.jpg"
            alt="Bouquet"
            className="bouquet-img bouquet-right"
            style={{ right: "-50px" }}
          />

          {/* Wrapped text in a relative div with z-index to ensure it sits ON TOP of images */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-7xl mb-4">🎉</span>
            <h2
              className="text-5xl md:text-6xl font-bold text-center"
              style={{
                fontFamily: "var(--font-dancing), cursive",
                color: "var(--kuromi-pink)",
              }}
            >
              She said yes!!
            </h2>

            <button className="btn-next mt-15" onClick={goNext}>
              Read my letter → 💌
            </button>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════ */}
      {/* SLIDE 4 — Love Letter                           */}
      {/* ════════════════════════════════════════════════ */}
      {slide === 4 && (
        <div
          key="s4"
          className={`slide-wrapper ${animClass}`}
          style={{ paddingTop: "2rem", paddingBottom: "5rem" }}
        >
          <h2
            className="text-3xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-dancing), cursive",
              color: "var(--kuromi-pink)",
            }}
          >
            💌 A letter for you
          </h2>

          <div className="letter-container">
            <p className="letter-body whitespace-pre-wrap">
              {typedText}
              {typedText.length < LETTER.length && (
                <span className="typewriter-cursor" />
              )}
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <button className="btn-back" onClick={goPrev}>
              ← Back
            </button>
            <button className="btn-next" onClick={goNext}>
              Next 💜 →
            </button>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════ */}
      {/* SLIDE 5 — Forever & Always Finale               */}
      {/* ════════════════════════════════════════════════ */}
      {slide === 5 && (
        <div key="s5" className={`slide-wrapper ${animClass}`}>
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-6"
            style={{
              fontFamily: "var(--font-dancing), cursive",
              color: "var(--kuromi-pink)",
            }}
          >
            Forever & always 💜
          </h2>

          <div
            className="flex flex-col items-center gap-2 p-8 rounded-3xl"
            style={{
              background: "rgba(155,89,182,0.12)",
              border: "2px solid rgba(155,89,182,0.25)",
              boxShadow: "0 0 40px rgba(155,89,182,0.15)",
            }}
          >
            <span
              className="text-6xl font-bold"
              style={{
                color: "var(--kuromi-pink)",
                fontFamily: "var(--font-dancing), cursive",
              }}
            >
              {time.days}
            </span>
            <span
              className="text-sm tracking-wide"
              style={{ color: "var(--kuromi-light)" }}
            >
              days of loving you & counting
            </span>
            <span
              className="text-xs mt-1"
              style={{ color: "var(--kuromi-light)", opacity: 0.6 }}
            >
              since September 20, 2023
            </span>
          </div>

          <p
            className="text-xl text-center mt-6 max-w-xs"
            style={{
              fontFamily: "var(--font-dancing), cursive",
              color: "var(--kuromi-light)",
            }}
          >
            Here&apos;s to {time.days} more, and {time.days} more after that. I
            love you, my love love of my life.
          </p>

          <button className="btn-back mt-8" onClick={goPrev}>
            ← Back
          </button>

          <button
            className="text-xs mt-4 underline opacity-40 hover:opacity-70 transition-opacity cursor-pointer"
            style={{ color: "var(--kuromi-light)" }}
            onClick={() => {
              setDirection("prev");
              setSlide(0);
              setNoPos(null);
            }}
          >
            🔄 Start over from the beginning
          </button>
        </div>
      )}
    </div>
  );
}
