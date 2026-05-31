import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { Phone, MapPin, Mic, ChevronRight, AlertTriangle, Bell, Navigation } from "lucide-react";

const MOODS = [
  { emoji: "🤩", label: "Amazing" },
  { emoji: "😊", label: "Good" },
  { emoji: "😌", label: "Okay" },
  { emoji: "😴", label: "Tired" },
  { emoji: "😰", label: "Anxious" },
];

export function DaughterHome() {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [checkedIn, setCheckedIn] = useState(false);
  const [isLocationSharing, setIsLocationSharing] = useState(false);
  const [sosHolding, setSosHolding] = useState(false);
  const [sosProgress, setSosProgress] = useState(0);
  const sosTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const sosProgressTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const startSOS = () => {
    setSosHolding(true);
    setSosProgress(0);
    sosProgressTimer.current = setInterval(() => {
      setSosProgress((p) => {
        if (p >= 100) return 100;
        return p + 2;
      });
    }, 60);
    sosTimer.current = setTimeout(() => {
      navigate("/daughter/sos-active");
    }, 3000);
  };

  const cancelSOS = () => {
    setSosHolding(false);
    setSosProgress(0);
    if (sosTimer.current) clearTimeout(sosTimer.current);
    if (sosProgressTimer.current) clearInterval(sosProgressTimer.current);
  };

  useEffect(() => {
    return () => {
      if (sosTimer.current) clearTimeout(sosTimer.current);
      if (sosProgressTimer.current) clearInterval(sosProgressTimer.current);
    };
  }, []);

  const triggerFakeCall = () => {
    alert("Incoming call from Maa 📞");
  };

  return (
    <div
      className="min-h-screen pb-24 overflow-x-hidden"
      style={{ background: "var(--background)", fontFamily: "var(--font-body)" }}
    >
      {/* ── Status bar area ── */}
      <div className="px-5 pt-14 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
          <span className="text-xs text-muted-foreground tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
            Ahmedabad · Safe
          </span>
        </div>
        <button className="relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-primary" />
        </button>
      </div>

      {/* ── Greeting ── */}
      <div className="px-5 pb-1">
        <p className="text-sm text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>
          {greeting} ☀️
        </p>
        <h1
          className="leading-tight text-foreground"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 8vw, 2.6rem)",
            fontWeight: 500,
            letterSpacing: "-0.01em",
          }}
        >
          Riya
        </h1>
      </div>

      {/* ── Community signal (SafePath steal) ── */}
      <div className="px-5 pb-8 pt-1">
        <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-full px-3 py-1.5">
          <div className="flex -space-x-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-full border border-white bg-emerald-400"
                style={{ opacity: 1 - i * 0.2 }}
              />
            ))}
          </div>
          <span className="text-xs text-emerald-700" style={{ fontFamily: "var(--font-body)" }}>
            47 women active nearby
          </span>
        </div>
      </div>

      {/* ── SOS Hero ── */}
      <div className="flex items-center justify-center mb-10 relative" style={{ height: 280 }}>
        {/* Outer pulse rings */}
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 200 + i * 44,
              height: 200 + i * 44,
              background: sosHolding
                ? `rgba(255,107,107,${0.08 - i * 0.02})`
                : `rgba(255,107,107,${0.06 - i * 0.015})`,
              animation: sosHolding
                ? `ping ${1.2 + i * 0.3}s cubic-bezier(0,0,0.2,1) ${i * 0.25}s infinite`
                : `pulse ${2.5 + i * 0.5}s ease-in-out ${i * 0.25}s infinite`,
              transition: "background 0.3s ease",
            }}
          />
        ))}

        {/* SOS button */}
        <button
          onMouseDown={startSOS}
          onMouseUp={cancelSOS}
          onMouseLeave={cancelSOS}
          onTouchStart={startSOS}
          onTouchEnd={cancelSOS}
          className="relative z-10 rounded-full flex items-center justify-center select-none"
          style={{
            width: 192,
            height: 192,
            background: sosHolding
              ? `conic-gradient(#FF6B6B ${sosProgress * 3.6}deg, rgba(255,107,107,0.15) 0deg)`
              : "rgba(255,107,107,0.12)",
            border: "3px solid rgba(255,107,107,0.3)",
            boxShadow: sosHolding
              ? "0 0 0 8px rgba(255,107,107,0.15), 0 20px 60px rgba(255,107,107,0.3)"
              : "0 8px 32px rgba(255,107,107,0.2)",
            transition: "box-shadow 0.3s ease",
          }}
        >
          {/* Inner circle */}
          <div
            className="absolute rounded-full flex flex-col items-center justify-center gap-1"
            style={{
              width: 156,
              height: 156,
              background: sosHolding ? "#FF6B6B" : "#FF6B6B",
              boxShadow: "0 4px 24px rgba(255,107,107,0.4)",
              transition: "all 0.2s ease",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span
              className="text-white text-xs tracking-widest uppercase"
              style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 11 }}
            >
              {sosHolding ? "Hold..." : "Hold for SOS"}
            </span>
          </div>
        </button>
      </div>

      {/* ── Quick Actions ── */}
      <div className="px-5 mb-5">
        <div className="grid grid-cols-2 gap-3">
          {/* Fake Call — taller left */}
          <button
            onClick={triggerFakeCall}
            className="rounded-3xl p-5 text-left active:scale-95 transition-transform"
            style={{
              background: "#FFF0E8",
              border: "1px solid rgba(255,107,107,0.12)",
            }}
          >
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "rgba(255,107,107,0.15)" }}
            >
              <Phone className="w-5 h-5" style={{ color: "#FF6B6B" }} />
            </div>
            <p
              className="text-foreground mb-1"
              style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15 }}
            >
              Fake Call
            </p>
            <p className="text-xs text-muted-foreground">Escape any situation</p>
          </button>

          {/* Right column — two stacked */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate("/daughter/map")}
              className="rounded-3xl p-4 text-left active:scale-95 transition-transform flex items-center gap-3"
              style={{
                background: "#E8F5F2",
                border: "1px solid rgba(22,160,133,0.12)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(22,160,133,0.15)" }}
              >
                <Navigation className="w-4 h-4" style={{ color: "#16A085" }} />
              </div>
              <div>
                <p
                  className="text-foreground"
                  style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14 }}
                >
                  Navigate
                </p>
                <p className="text-xs text-muted-foreground">Safe routes</p>
              </div>
            </button>

            <button
              onClick={() => setIsLocationSharing(!isLocationSharing)}
              className="rounded-3xl p-4 text-left active:scale-95 transition-transform flex items-center gap-3"
              style={{
                background: isLocationSharing ? "#E8F5F2" : "#F5F0FF",
                border: `1px solid ${isLocationSharing ? "rgba(22,160,133,0.2)" : "rgba(139,92,246,0.12)"}`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: isLocationSharing ? "rgba(22,160,133,0.15)" : "rgba(139,92,246,0.12)",
                }}
              >
                <MapPin
                  className="w-4 h-4"
                  style={{ color: isLocationSharing ? "#16A085" : "#8B5CF6" }}
                />
              </div>
              <div>
                <p
                  className="text-foreground"
                  style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 14 }}
                >
                  {isLocationSharing ? "Sharing" : "Location"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isLocationSharing ? "Family can see you" : "Share with family"}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* ── Ghar Se Preview Card ── */}
      <div className="px-5 mb-5">
        <button
          onClick={() => navigate("/daughter/family")}
          className="w-full rounded-3xl p-5 text-left active:scale-95 transition-transform"
          style={{
            background: "linear-gradient(135deg, #E8F5F2 0%, #D4EDE7 100%)",
            border: "1px solid rgba(22,160,133,0.15)",
          }}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p
                className="text-xs mb-2 tracking-wide uppercase"
                style={{
                  color: "#16A085",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                }}
              >
                Ghar Se
              </p>
              <h3
                className="mb-1 text-foreground"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  fontSize: 18,
                  lineHeight: 1.3,
                }}
              >
                Maa sent a voice note 🎙️
              </h3>
              <p className="text-xs text-muted-foreground">2 minutes ago · 0:45</p>

              <div className="flex items-center gap-2 mt-3">
                <div
                  className="flex items-center gap-1.5 rounded-full px-3 py-1.5"
                  style={{ background: "rgba(22,160,133,0.12)" }}
                >
                  <Mic className="w-3 h-3" style={{ color: "#16A085" }} />
                  <div className="flex gap-0.5 items-center">
                    {[3, 6, 4, 8, 5, 7, 3, 6, 4, 5].map((h, i) => (
                      <div
                        key={i}
                        className="w-0.5 rounded-full"
                        style={{ height: h * 2, background: "#16A085", opacity: 0.7 }}
                      />
                    ))}
                  </div>
                  <span className="text-xs" style={{ color: "#16A085" }}>0:45</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div
                className="w-12 h-12 rounded-full overflow-hidden"
                style={{ border: "2px solid rgba(22,160,133,0.3)" }}
              >
                <div
                  className="w-full h-full flex items-center justify-center text-xl"
                  style={{ background: "#C8E6C9" }}
                >
                  👩
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-4 pt-4" style={{ borderTop: "1px solid rgba(22,160,133,0.15)" }}>
            <span className="text-sm" style={{ color: "#16A085", fontWeight: 600 }}>🔥 14 day streak</span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-muted-foreground">Parents feel peaceful today 💚</span>
          </div>
        </button>
      </div>

      {/* ── Morning Hello / Check-in ── */}
      <div className="px-5 mb-5">
        {!checkedIn ? (
          <button
            onClick={() => setCheckedIn(true)}
            className="w-full rounded-3xl p-5 text-left active:scale-95 transition-transform"
            style={{
              background: "linear-gradient(135deg, #FFF5E0 0%, #FFE8C0 100%)",
              border: "1px solid rgba(255,184,77,0.2)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className="text-xs mb-1 uppercase tracking-wide"
                  style={{ color: "#D4860A", fontWeight: 600, letterSpacing: "0.08em" }}
                >
                  Morning Hello
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 500,
                    fontSize: 18,
                    color: "#2C1810",
                    lineHeight: 1.3,
                  }}
                >
                  Send your hello 🌸
                </h3>
                <p className="text-xs text-muted-foreground mt-1">Let Maa & Papa know you're okay</p>
              </div>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: "rgba(255,184,77,0.2)" }}
              >
                🌸
              </div>
            </div>
          </button>
        ) : (
          <div
            className="rounded-3xl p-5"
            style={{
              background: "linear-gradient(135deg, #E8F5F2 0%, #D4EDE7 100%)",
              border: "1px solid rgba(22,160,133,0.15)",
            }}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p
                  style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "#16A085" }}
                >
                  Hello sent at 8:15 AM
                </p>
                <p className="text-xs text-muted-foreground">Maa saw it · 2 min ago</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Mood row ── */}
      <div className="px-5 mb-5">
        <p
          className="text-sm mb-3 text-muted-foreground"
          style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
        >
          How are you feeling?
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {MOODS.map((mood) => (
            <button
              key={mood.label}
              onClick={() => setSelectedMood(mood.label)}
              className="flex-shrink-0 rounded-2xl px-4 py-3 flex flex-col items-center gap-1 active:scale-95 transition-all"
              style={{
                background:
                  selectedMood === mood.label ? "rgba(255,107,107,0.12)" : "rgba(255,255,255,0.8)",
                border: `1.5px solid ${
                  selectedMood === mood.label
                    ? "rgba(255,107,107,0.4)"
                    : "rgba(139,115,85,0.1)"
                }`,
                minWidth: 68,
              }}
            >
              <span className="text-2xl">{mood.emoji}</span>
              <span
                className="text-xs"
                style={{
                  color: selectedMood === mood.label ? "#FF6B6B" : "#8B7355",
                  fontWeight: selectedMood === mood.label ? 600 : 400,
                }}
              >
                {mood.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Nearby alert pill ── */}
      <div className="px-5">
        <button
          onClick={() => navigate("/daughter/community")}
          className="w-full rounded-2xl p-4 flex items-center gap-3 active:scale-95 transition-transform"
          style={{
            background: "rgba(231,76,60,0.06)",
            border: "1px solid rgba(231,76,60,0.15)",
          }}
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(231,76,60,0.1)" }}
          >
            <AlertTriangle className="w-4 h-4" style={{ color: "#E74C3C" }} />
          </div>
          <div className="flex-1 text-left">
            <p
              className="text-sm"
              style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "#E74C3C" }}
            >
              2 reports near you
            </p>
            <p className="text-xs text-muted-foreground">Navrangpura · 0.3 km away</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
