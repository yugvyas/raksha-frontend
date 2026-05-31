import { useState } from "react";
import { useNavigate } from "react-router";

const HERO_PHOTO = "https://images.unsplash.com/photo-1573569890671-66f5f5788499?w=800&h=1200&fit=crop&auto=format&q=80";

export function OnboardingScreen() {
  const navigate = useNavigate();
  const [pressed, setPressed] = useState<"daughter" | "parent" | null>(null);

  const go = (role: "daughter" | "parent") => {
    setPressed(role);
    setTimeout(() => navigate(role === "daughter" ? "/daughter" : "/parent"), 280);
  };

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ fontFamily: "var(--font-body)" }}
    >
      {/* ── Full-bleed photo ── */}
      <div className="absolute inset-0">
        <img
          src={HERO_PHOTO}
          alt="Indian women walking together"
          className="w-full h-full object-cover object-center"
          style={{ filter: "brightness(0.55)" }}
        />
        {/* Gradient: transparent at top, very dark at bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.72) 65%, rgba(0,0,0,0.92) 100%)",
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Top — wordmark */}
        <div className="px-6 pt-16">
          <div className="flex items-center gap-2">
            {/* Shield mark */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(255,107,107,0.9)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 22,
                fontWeight: 500,
                color: "white",
                letterSpacing: "0.02em",
              }}
            >
              Raksha
            </span>
          </div>
        </div>

        {/* Middle — human truth headline */}
        <div className="flex-1 flex items-end px-6 pb-10">
          <div>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.4rem, 9vw, 3.2rem)",
                fontWeight: 400,
                color: "white",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              Going home
              <br />
              should never
              <br />
              <em>feel brave.</em>
            </h1>
            <p
              className="mt-4"
              style={{
                fontSize: 15,
                color: "rgba(255,255,255,0.65)",
                lineHeight: 1.6,
                maxWidth: 280,
              }}
            >
              For the daughter chasing her dreams.<br />
              For the parents who left a light on.
            </p>
          </div>
        </div>

        {/* Bottom — role cards */}
        <div className="px-4 pb-10 space-y-3">

          {/* Daughter card */}
          <button
            onClick={() => go("daughter")}
            className="w-full rounded-3xl p-5 text-left transition-all active:scale-95"
            style={{
              background:
                pressed === "daughter"
                  ? "rgba(255,107,107,0.95)"
                  : "rgba(255,255,255,0.12)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.2)",
              boxShadow:
                pressed === "daughter"
                  ? "0 8px 32px rgba(255,107,107,0.5)"
                  : "none",
              transition: "all 0.25s ease",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{
                    background:
                      pressed === "daughter"
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(255,107,107,0.25)",
                  }}
                >
                  🌸
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 19,
                      fontWeight: 500,
                      color: "white",
                      lineHeight: 1.2,
                    }}
                  >
                    I'm a Daughter
                  </p>
                  <p
                    className="mt-0.5"
                    style={{ fontSize: 13, color: "rgba(255,255,255,0.65)" }}
                  >
                    Stay safe. Stay free. Stay connected.
                  </p>
                </div>
              </div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9,18 15,12 9,6" />
              </svg>
            </div>
          </button>

          {/* Parent card */}
          <button
            onClick={() => go("parent")}
            className="w-full rounded-3xl p-5 text-left transition-all active:scale-95"
            style={{
              background:
                pressed === "parent"
                  ? "rgba(22,160,133,0.95)"
                  : "rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.14)",
              boxShadow:
                pressed === "parent"
                  ? "0 8px 32px rgba(22,160,133,0.5)"
                  : "none",
              transition: "all 0.25s ease",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{
                    background:
                      pressed === "parent"
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(22,160,133,0.25)",
                  }}
                >
                  🏠
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 19,
                      fontWeight: 500,
                      color: "white",
                      lineHeight: 1.2,
                    }}
                  >
                    I'm a Parent
                  </p>
                  <p
                    className="mt-0.5"
                    style={{ fontSize: 13, color: "rgba(255,255,255,0.65)" }}
                  >
                    Peace of mind. Every single day.
                  </p>
                </div>
              </div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9,18 15,12 9,6" />
              </svg>
            </div>
          </button>

          {/* Footer */}
          <p
            className="text-center pt-2"
            style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}
          >
            Made with love for families across India 🇮🇳
          </p>
        </div>
      </div>
    </div>
  );
}
