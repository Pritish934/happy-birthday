"use client";
import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ───────────────────────────────────────────────
const PHOTOS = [
  { id: 1, caption: "The day I knew you were magic ✨", src: "/her1.jpeg" },
  { id: 2, caption: "Your smile is my whole world 🌍", src: "/her2.jpeg" },
  {
    id: 3,
    caption: "Adventures with my favourite person 🗺️",
    src: "/her3.jpeg",
  },
  {
    id: 4,
    caption: "Laughing until we couldn't breathe 😂",
    src: "/her4.jpeg",
  },
  {
    id: 5,
    caption: "This moment... forever in my heart 💖",
    src: "/her5.jpeg",
  },
  { id: 6, caption: "You make ordinary extraordinary ⭐", src: "/her6.jpeg" },
  { id: 7, caption: "My partner, my best friend 🤝", src: "/her7.jpeg" },
  {
    id: 8,
    caption: "Every photo with you is a treasure 📸",
    src: "/her8.jpeg",
  },
  { id: 9, caption: "The way you look at the world 🌸", src: "/her9.jpeg" },
  { id: 10, caption: "Us, always and forever 🥂", src: "/her10.jpeg" },
  {
    id: 11,
    caption: "Your laugh is my favourite sound 🎵",
    src: "/her11.jpeg",
  },
  { id: 12, caption: "Growing together, every single day 🌱", src: null },
];

const REASONS = [
  { emoji: "😂", text: "Your smile is the best thing in the entire universe" },
  { emoji: "🌟", text: "You make everyone around you shine brighter" },
  { emoji: "💪", text: "Your strength inspires me every single day" },
  { emoji: "🎨", text: "The way you see beauty in everything around you" },
  { emoji: "🫂", text: "Your hugs feel like home, always warm & safe" },
  { emoji: "🧠", text: "How incredibly smart and thoughtful you are" },
  { emoji: "🌺", text: "Your kindness blooms like flowers in spring" },
  { emoji: "🎭", text: "You can light up any room just by walking in" },
  { emoji: "🦋", text: "The way you grow and evolve, endlessly beautiful" },
  { emoji: "🍫", text: "You make even the worst days feel sweet" },
  { emoji: "🌙", text: "You are my calm in every storm, my peace" },
  { emoji: "💫", text: "Everything about you is simply, absolutely magical" },
];

const HEART_CHARS = ["🩷", "💕", "💖", "💗", "💓", "✨", "🌸", "⭐", "🎀"];

// ─── CONFETTI ────────────────────────────────────────────
function useConfetti(canvasRef) {
  const particles = useRef([]);
  const raf = useRef(null);
  const COLORS = [
    "#FF6B9D",
    "#C77DFF",
    "#FFD166",
    "#FF6B6B",
    "#06D6A0",
    "#FFB3CC",
  ];

  const burst = useCallback((x, y, count = 60) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8;
      particles.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 6 + Math.random() * 8,
        life: 1,
        decay: 0.015 + Math.random() * 0.01,
        shape: Math.random() > 0.5 ? "circle" : "rect",
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
      });
    }
  }, []);

  const rain = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    for (let i = 0; i < 200; i++) {
      setTimeout(() => {
        burst(Math.random() * canvas.width, -10, 3);
      }, i * 30);
    }
  }, [burst, canvasRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current = particles.current.filter((p) => p.life > 0);
      for (const p of particles.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.vx *= 0.99;
        p.life -= p.decay;
        p.rotation += p.rotSpeed;
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }
      raf.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef]);

  return { burst, rain };
}

// ─── FLOATING HEARTS COMPONENT ───────────────────────────
function FloatingHearts() {
  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    char: HEART_CHARS[i % HEART_CHARS.length],
    left: `${(i * 5.2) % 100}%`,
    delay: `${(i * 0.7) % 8}s`,
    duration: `${6 + (i % 5)}s`,
    size: `${14 + (i % 3) * 8}px`,
  }));

  return (
    <div className="floating-hearts">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="heart"
          style={{
            left: h.left,
            bottom: 0,
            fontSize: h.size,
            animationDelay: h.delay,
            animationDuration: h.duration,
          }}
        >
          {h.char}
        </span>
      ))}
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────
export default function BirthdayPage() {
  const canvasRef = useRef(null);
  const { burst, rain } = useConfetti(canvasRef);

  const [entered, setEntered] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  // Scroll-reveal
  useEffect(() => {
    if (!entered) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.1 },
    );
    document
      .querySelectorAll(".reveal, .photo-card, .reason-card")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [entered]);

  // Stagger photo cards
  useEffect(() => {
    if (!entered) return;
    document.querySelectorAll(".photo-card").forEach((el, i) => {
      el.style.transitionDelay = `${i * 80}ms`;
    });
    document.querySelectorAll(".reason-card").forEach((el, i) => {
      el.style.transitionDelay = `${i * 60}ms`;
    });
  }, [entered]);

  const handleEnter = () => {
    setEntered(true);
    setTimeout(() => rain(), 800);
  };

  const handleCardClick = (e, photo) => {
    const rect = e.currentTarget.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40);
    setLightbox(photo);
  };

  const handleSectionClick = (e) => {
    burst(e.clientX, e.clientY, 20);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <>
      <canvas ref={canvasRef} id="confetti-canvas" />
      {/* ── ENTRANCE OVERLAY ── */}
      <div className={`entrance-overlay ${entered ? "hidden" : ""}`}>
        <div style={{ textAlign: "center", padding: "0 24px" }}>
          <div
            style={{
              fontSize: "5rem",
              marginBottom: "16px",
              animation: "cakeBounce 1s ease-in-out infinite",
            }}
          >
            🎂
          </div>
          <h1
            style={{
              fontFamily: "'Pacifico', cursive",
              fontSize: "clamp(2rem, 8vw, 4rem)",
              color: "white",
              marginBottom: "12px",
              textShadow: "0 4px 20px rgba(0,0,0,0.2)",
            }}
          >
            A Special Surprise!
          </h1>
          <p
            style={{
              fontFamily: "'Dancing Script', cursive",
              color: "rgba(255,255,255,0.9)",
              fontSize: "clamp(1rem, 3vw, 1.5rem)",
              marginBottom: "40px",
            }}
          >
            Made with all my love, just for you 💕
          </p>
          <button
            className="entrance-btn"
            onTouchStart={handleEnter}
            onClick={handleEnter}
          >
            Open Your Gift 🎁
          </button>
        </div>
      </div>
      {/* ── LIGHTBOX ── */}
      <div
        className={`lightbox ${lightbox ? "open" : ""}`}
        onClick={() => setLightbox(null)}
      >
        <button className="lightbox-close" onClick={() => setLightbox(null)}>
          ✕
        </button>
        {lightbox &&
          (lightbox.src ? (
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <div
              className="lightbox-placeholder"
              onClick={(e) => e.stopPropagation()}
            >
              <span>📸</span>
              <p
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "1.4rem",
                  padding: "0 24px",
                  textAlign: "center",
                }}
              >
                {lightbox.caption}
              </p>
              <p
                style={{
                  fontSize: "0.85rem",
                  opacity: 0.8,
                  fontFamily: "'Quicksand', sans-serif",
                }}
              >
                Replace src in PHOTOS array with your image path
              </p>
            </div>
          ))}
      </div>
      ── MUSIC BUTTON ── /*{" "}
      <button className="music-btn" onClick={toggleMusic} title="Toggle music">
        {playing ? "🔊" : "🎵"}
      </button>
      {/* Add your music file to /public/song.mp3 */}
      <audio ref={audioRef} loop>
        <source src="/song.mp3" type="audio/mpeg" />
      </audio>{" "}
      */
      {/* HERO SECTION */}
      <section className="hero-section" onClick={handleSectionClick}>
        <FloatingHearts />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            padding: "0 24px",
          }}
        >
          <div className="cake-container">🎂</div>

          <h1 className="hero-title">
            Happy Birthday
            <br />
            My Love!
          </h1>

          <p className="hero-subtitle">
            Today the whole world celebrates YOU 🎉
          </p>

          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              marginTop: "32px",
              flexWrap: "wrap",
            }}
          >
            {["🎈", "🌸", "✨", "💖", "🎀", "🌈", "⭐", "🦋"].map((e, i) => (
              <span
                key={i}
                style={{
                  fontSize: "2rem",
                  animation: `wiggle ${2 + i * 0.3}s ease-in-out infinite`,
                  display: "inline-block",
                }}
              >
                {e}
              </span>
            ))}
          </div>
        </div>

        <div className="scroll-hint">
          <span>Scroll for your surprise</span>
          <span style={{ fontSize: "1.5rem" }}>⬇️</span>
        </div>
      </section>
      {/* GALLERY SECTION */}
      <section className="section gallery-section" onClick={handleSectionClick}>
        <h2 className="section-title reveal">Our Beautiful Memories 📸</h2>
        <p
          className="reveal"
          style={{
            fontFamily: "'Dancing Script', cursive",
            textAlign: "center",
            color: "#C77DFF",
            fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
            marginBottom: "48px",
            marginTop: "-36px",
          }}
        >
          Every moment with you is my favourite ✨
        </p>

        <div className="photo-grid">
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.id}
              className="photo-card"
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={(e) => handleCardClick(e, photo)}
            >
              {photo.src ? (
                <img src={photo.src} alt={photo.caption} />
              ) : (
                <div className="photo-placeholder">
                  <span style={{ fontSize: "3rem" }}>📷</span>
                  <span
                    style={{
                      fontFamily: "'Quicksand', sans-serif",
                      fontSize: "0.8rem",
                      opacity: 0.7,
                    }}
                  >
                    Add your photo here
                  </span>
                  <span
                    style={{
                      color: "#C77DFF",
                      fontFamily: "'Dancing Script', cursive",
                      fontSize: "1rem",
                    }}
                  >
                    Photo {photo.id}
                  </span>
                </div>
              )}
              <div className="photo-overlay">
                <p className="photo-caption">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* REASONS SECTION */}
      <section className="section reasons-section" onClick={handleSectionClick}>
        <h2 className="section-title reveal">Why I Love You 💕</h2>
        <p
          className="reveal"
          style={{
            fontFamily: "'Dancing Script', cursive",
            textAlign: "center",
            color: "#FF6B9D",
            fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
            marginBottom: "48px",
            marginTop: "-36px",
          }}
        >
          (The list is actually infinite, but here's a start...)
        </p>

        <div className="reasons-grid">
          {REASONS.map((reason, i) => (
            <div
              key={i}
              className="reason-card"
              style={{ transitionDelay: `${i * 60}ms` }}
              onClick={(e) => {
                e.stopPropagation();
                burst(e.clientX, e.clientY, 30);
              }}
            >
              <span
                className="reason-emoji"
                style={{ animationDelay: `${i * 0.3}s` }}
              >
                {reason.emoji}
              </span>
              <p className="reason-text">{reason.text}</p>
            </div>
          ))}
        </div>
      </section>
      {/* LOVE LETTER SECTION */}
      <section className="section letter-section" onClick={handleSectionClick}>
        <h2 className="section-title reveal">A Letter From My Heart 💌</h2>

        <div className="letter-card reveal">
          <p className="letter-text">
            My dearest Babe,
            <br />
            <br />
            On this beautiful day that the world gave us <strong>you</strong>, I
            want you to know just how much you mean to me.
            <br />
            <br />
            Every single morning I wake up grateful that somehow, out of all the
            billions of people in this world,
            <strong>I get to be yours</strong>.
            <br />
            <br />
            You bring colour to my days, warmth to my nights, and laughter to
            the moments in between. You are{" "}
            <strong>endlessly kind, impossibly beautiful</strong>, and more than
            I ever dared to dream of.
            <br />
            <br />I promise to celebrate you — not just today — but
            <strong>every single day</strong> for as long as you'll let me.
            <br />
            <br />
            Happy Birthday, my love. 🎂
            <br />
            The world is so lucky to have you in it.
            <br />
            And I am the luckiest of all.
            <br />
            <br />
            <strong>Forever yours Pretu💕</strong>
          </p>
        </div>
      </section>
      {/* BIRTHDAY WISH SECTION */}
      <section className="wish-section" onClick={handleSectionClick}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              fontSize: "clamp(4rem, 12vw, 8rem)",
              marginBottom: "16px",
              filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.2))",
            }}
          >
            🎉
          </div>
          <h2 className="wish-title">Happy Birthday!</h2>
          <p className="wish-subtitle">
            May this year bring you everything your heart desires — adventures,
            joy, laughter, and all the love you deserve.
            <br />
            <br />I love you more than words can ever say. 💖
          </p>

          <div
            style={{
              marginTop: "48px",
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {["🎂", "🎈", "🥂", "🌸", "💫", "🎊"].map((e, i) => (
              <span
                key={i}
                style={{
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  display: "inline-block",
                  animation: `cakeBounce ${1.5 + i * 0.2}s ease-in-out infinite`,
                  animationDelay: `${i * 0.15}s`,
                  filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.15))",
                }}
              >
                {e}
              </span>
            ))}
          </div>

          <button
            style={{
              marginTop: "48px",
              background: "white",
              color: "#FF6B9D",
              border: "none",
              padding: "18px 48px",
              borderRadius: "999px",
              fontFamily: "'Quicksand', sans-serif",
              fontWeight: 700,
              fontSize: "1.1rem",
              cursor: "pointer",
              boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
              transition: "all 0.3s ease",
              display: "block",
              margin: "48px auto 0",
            }}
            onClick={(e) => {
              e.stopPropagation();
              rain();
            }}
            onMouseEnter={(e) =>
              (e.target.style.transform = "scale(1.05) translateY(-3px)")
            }
            onMouseLeave={(e) =>
              (e.target.style.transform = "scale(1) translateY(0)")
            }
          >
            🎊 Celebrate Again! 🎊
          </button>
        </div>
      </section>
      {/* FOOTER */}
      <footer
        style={{
          background: "#FFF0F5",
          padding: "40px 20px",
          textAlign: "center",
          borderTop: "2px dashed #FFB3CC",
        }}
      >
        <p
          style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
            color: "#C77DFF",
          }}
        >
          Made with 💖 just for you — Happy Birthday, My Love!
        </p>
        <p
          style={{
            fontFamily: "'Quicksand', sans-serif",
            fontSize: "0.8rem",
            color: "#FFB3CC",
            marginTop: "8px",
          }}
        >
          Click anywhere to make confetti explode 🎉
        </p>
      </footer>
      <style>{`
        @keyframes cakeBounce {
          0%,100% { transform: translateY(0) scale(1); }
          50%     { transform: translateY(-15px) scale(1.05); }
        }
        @keyframes wiggle {
          0%,100% { transform: rotate(-5deg); }
          50%     { transform: rotate(5deg); }
        }
      `}</style>
    </>
  );
}
