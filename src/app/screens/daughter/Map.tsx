import { useState } from "react";
import { Search, Navigation, MapPin, Shield, AlertTriangle, ChevronRight, Clock, Star, Phone, X, CheckCircle } from "lucide-react";

type Mode = "browse" | "routes" | "navigating";

const SAVED_PLACES = [
  { label: "Home", emoji: "🏠", address: "Satellite, Ahmedabad" },
  { label: "College", emoji: "🎓", address: "Navrangpura, Ahmedabad" },
  { label: "Work", emoji: "💼", address: "SG Highway, Ahmedabad" },
];

const ROUTES = [
  {
    grade: "A+",
    gradeColor: "#16A085",
    gradeBg: "rgba(22,160,133,0.12)",
    duration: "25 min",
    distance: "3.2 km",
    verifiedBy: 12,
    verifiedAgo: "today",
    tags: ["Well-lit", "Police nearby", "Crowded"],
    path: "M 30,180 Q 80,160 120,140 Q 160,120 200,100 Q 240,80 280,70",
    pathColor: "#16A085",
    note: "Longest but safest",
  },
  {
    grade: "A",
    gradeColor: "#2980B9",
    gradeBg: "rgba(41,128,185,0.10)",
    duration: "18 min",
    distance: "2.1 km",
    verifiedBy: 8,
    verifiedAgo: "3 hrs ago",
    tags: ["Shops open", "Street lights"],
    path: "M 30,180 Q 100,155 160,120 Q 220,90 280,70",
    pathColor: "#2980B9",
    note: "Balanced route",
  },
  {
    grade: "B",
    gradeColor: "#D4860A",
    gradeBg: "rgba(212,134,10,0.10)",
    duration: "15 min",
    distance: "2.0 km",
    verifiedBy: 3,
    verifiedAgo: "yesterday",
    tags: ["Quiet/isolated"],
    path: "M 30,180 Q 120,170 190,140 Q 240,115 280,70",
    pathColor: "#D4860A",
    note: "Fastest but less verified",
  },
];

const UNSAFE_ZONES = [
  { cx: 155, cy: 145, r: 18, label: "Harassment reported" },
  { cx: 230, cy: 105, r: 14, label: "Poorly lit" },
];

const SAFE_SPOTS = [
  { cx: 195, cy: 115, emoji: "🚔", label: "Police Post" },
  { cx: 140, cy: 130, emoji: "🏥", label: "Apollo Hospital" },
];

export function DaughterMap() {
  const [mode, setMode] = useState<Mode>("browse");
  const [selectedRoute, setSelectedRoute] = useState(0);
  const [destination, setDestination] = useState("");
  const [iFeelUnsafeOpen, setIFeelUnsafeOpen] = useState(false);
  const [arrived, setArrived] = useState(false);

  const startNavigation = () => setMode("navigating");
  const beginSearch = () => setMode("routes");

  if (arrived) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center" style={{ background: "#E8F5F2" }}>
        <div className="text-7xl mb-6">🎉</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 500, color: "#2C1810", lineHeight: 1.2 }}>
          You arrived safely!
        </h1>
        <p className="text-muted-foreground mt-3 mb-8" style={{ fontFamily: "var(--font-body)" }}>
          Maa & Papa have been notified. They're relieved 💚
        </p>
        <div className="w-full rounded-3xl p-5 mb-4" style={{ background: "white", border: "1px solid rgba(22,160,133,0.2)" }}>
          <p className="text-sm text-muted-foreground mb-2" style={{ fontFamily: "var(--font-body)" }}>How was this route?</p>
          <div className="flex justify-center gap-3">
            {["😨 Very Unsafe", "😟 Unsafe", "😐 Okay", "🙂 Safe", "😊 Very Safe"].map((r, i) => (
              <button key={i} className="text-xs px-2 py-1 rounded-xl" style={{ background: "rgba(22,160,133,0.1)", color: "#16A085", fontFamily: "var(--font-body)" }}>
                {r}
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={() => { setArrived(false); setMode("browse"); }}
          className="w-full py-4 rounded-2xl text-white"
          style={{ background: "#16A085", fontFamily: "var(--font-body)", fontWeight: 600 }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ background: "var(--background)" }}>

      {/* ── Map Canvas ── */}
      <div className="relative flex-shrink-0" style={{ height: mode === "navigating" ? "45vh" : "42vh" }}>
        {/* SVG Street Map */}
        <svg width="100%" height="100%" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
          {/* Background */}
          <rect width="320" height="200" fill="#EAE6DF" />

          {/* Blocks */}
          {[
            [20,20,60,40], [100,15,80,35], [200,10,90,40],
            [20,80,50,50], [90,70,70,45], [180,65,80,50],
            [280,20,30,60], [270,100,40,50], [20,145,55,40],
            [95,130,65,50], [180,125,60,45], [255,140,50,45],
          ].map(([x,y,w,h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill="#D6D0C4" opacity="0.6" />
          ))}

          {/* Main roads */}
          <line x1="0" y1="100" x2="320" y2="100" stroke="#FFFFFF" strokeWidth="6" opacity="0.7" />
          <line x1="0" y1="60" x2="320" y2="60" stroke="#FFFFFF" strokeWidth="4" opacity="0.5" />
          <line x1="0" y1="150" x2="320" y2="150" stroke="#FFFFFF" strokeWidth="4" opacity="0.5" />
          <line x1="80" y1="0" x2="80" y2="200" stroke="#FFFFFF" strokeWidth="5" opacity="0.6" />
          <line x1="180" y1="0" x2="180" y2="200" stroke="#FFFFFF" strokeWidth="5" opacity="0.6" />
          <line x1="270" y1="0" x2="270" y2="200" stroke="#FFFFFF" strokeWidth="4" opacity="0.5" />

          {/* Route paths — show all in browse/routes mode, only selected in navigating */}
          {(mode === "navigating" ? [ROUTES[selectedRoute]] : ROUTES).map((route, i) => (
            <path
              key={i}
              d={route.path}
              fill="none"
              stroke={route.pathColor}
              strokeWidth={mode === "navigating" ? 5 : (i === selectedRoute ? 4 : 2.5)}
              strokeLinecap="round"
              opacity={mode === "navigating" ? 1 : (i === selectedRoute ? 1 : 0.35)}
              strokeDasharray={i === selectedRoute ? "none" : "6,4"}
            />
          ))}

          {/* Unsafe zones */}
          {UNSAFE_ZONES.map((z, i) => (
            <g key={i}>
              <circle cx={z.cx} cy={z.cy} r={z.r} fill="rgba(231,76,60,0.15)" stroke="rgba(231,76,60,0.4)" strokeWidth="1" />
              <text x={z.cx} y={z.cy + 1} textAnchor="middle" dominantBaseline="middle" fontSize="10">⚠️</text>
            </g>
          ))}

          {/* Safe spots */}
          {SAFE_SPOTS.map((s, i) => (
            <g key={i}>
              <circle cx={s.cx} cy={s.cy} r="11" fill="rgba(22,160,133,0.15)" stroke="rgba(22,160,133,0.4)" strokeWidth="1" />
              <text x={s.cx} y={s.cy + 1} textAnchor="middle" dominantBaseline="middle" fontSize="11">{s.emoji}</text>
            </g>
          ))}

          {/* You are here */}
          <circle cx="30" cy="180" r="8" fill="white" stroke="#FF6B6B" strokeWidth="2" />
          <circle cx="30" cy="180" r="4" fill="#FF6B6B" />
          <circle cx="30" cy="180" r="14" fill="rgba(255,107,107,0.15)" />

          {/* Destination */}
          <circle cx="280" cy="70" r="8" fill="white" stroke="#16A085" strokeWidth="2" />
          <text x="280" y="71" textAnchor="middle" dominantBaseline="middle" fontSize="9">🎓</text>
        </svg>

        {/* Search bar overlay */}
        <div className="absolute top-0 left-0 right-0 pt-14 px-4">
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              border: "1px solid rgba(139,115,85,0.1)",
            }}
          >
            <Search className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <input
              type="text"
              placeholder="Where to?"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onFocus={() => mode === "browse" && setMode("routes")}
              className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
              style={{ fontFamily: "var(--font-body)" }}
            />
            {destination && (
              <button onClick={() => { setDestination(""); setMode("browse"); }}>
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>

        {/* Active navigation ETA bar */}
        {mode === "navigating" && (
          <div
            className="absolute bottom-4 left-4 right-4 rounded-2xl px-4 py-3 flex items-center justify-between"
            style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }}
          >
            <div>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, color: "#2C1810" }}>18 min</p>
              <p className="text-xs text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>2.1 km · Arriving ~4:35 PM</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-emerald-600" style={{ fontWeight: 600 }}>Live</span>
            </div>
          </div>
        )}
      </div>

      {/* ── Bottom Sheet ── */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>

        {/* BROWSE MODE */}
        {mode === "browse" && (
          <div className="px-4 pt-5 pb-6">
            <p className="text-xs text-muted-foreground mb-3 uppercase tracking-wider" style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>
              Saved places
            </p>
            <div className="space-y-2">
              {SAVED_PLACES.map((place) => (
                <button
                  key={place.label}
                  onClick={() => { setDestination(place.label); setMode("routes"); }}
                  className="w-full rounded-2xl px-4 py-3 flex items-center gap-3 active:scale-98 transition-transform text-left"
                  style={{ background: "white", border: "1px solid rgba(139,115,85,0.1)" }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "rgba(255,107,107,0.08)" }}>
                    {place.emoji}
                  </div>
                  <div className="flex-1">
                    <p style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15, color: "#2C1810" }}>{place.label}</p>
                    <p className="text-xs text-muted-foreground">{place.address}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl p-4" style={{ background: "rgba(231,76,60,0.06)", border: "1px solid rgba(231,76,60,0.12)" }}>
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#E74C3C" }} />
                <div>
                  <p style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 13, color: "#E74C3C" }}>2 unsafe zones nearby</p>
                  <p className="text-xs text-muted-foreground mt-0.5">MG Road Junction · Railway Station Back Gate</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ROUTE SELECTION MODE */}
        {mode === "routes" && (
          <div className="pt-4 pb-32">
            <div className="px-4 mb-4">
              <p style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 500, color: "#2C1810" }}>
                Routes to {destination || "College"}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: "var(--font-body)" }}>Sorted by safety score</p>
            </div>

            <div className="px-4 space-y-3">
              {ROUTES.map((route, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedRoute(i)}
                  className="w-full rounded-3xl p-4 text-left transition-all active:scale-98"
                  style={{
                    background: selectedRoute === i ? route.gradeBg : "white",
                    border: `1.5px solid ${selectedRoute === i ? route.gradeColor : "rgba(139,115,85,0.1)"}`,
                    boxShadow: selectedRoute === i ? `0 4px 20px ${route.gradeColor}22` : "none",
                  }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {/* Grade badge */}
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ background: route.gradeBg, border: `1.5px solid ${route.gradeColor}40` }}
                      >
                        <span style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, color: route.gradeColor }}>
                          {route.grade}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15, color: "#2C1810" }}>{route.duration}</span>
                          <span className="text-muted-foreground text-xs">· {route.distance}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: "var(--font-body)" }}>{route.note}</p>
                      </div>
                    </div>
                    {selectedRoute === i && (
                      <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: route.gradeColor }} />
                    )}
                  </div>

                  {/* Verified by women — SafePath steal */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className="flex -space-x-1">
                      {[...Array(Math.min(route.verifiedBy, 3))].map((_, j) => (
                        <div key={j} className="w-4 h-4 rounded-full border border-white" style={{ background: route.gradeColor, opacity: 1 - j * 0.2 }} />
                      ))}
                    </div>
                    <span className="text-xs" style={{ color: route.gradeColor, fontFamily: "var(--font-body)", fontWeight: 500 }}>
                      Verified by {route.verifiedBy} women · {route.verifiedAgo}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-2 flex-wrap">
                    {route.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-lg"
                        style={{
                          background: `${route.gradeColor}14`,
                          color: route.gradeColor,
                          fontFamily: "var(--font-body)",
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* NAVIGATING MODE */}
        {mode === "navigating" && (
          <div className="px-4 pt-5 pb-32">
            <div className="rounded-3xl p-4 mb-4" style={{ background: "rgba(22,160,133,0.08)", border: "1px solid rgba(22,160,133,0.15)" }}>
              <div className="flex items-center gap-3">
                <Navigation className="w-5 h-5" style={{ color: "#16A085" }} />
                <div>
                  <p style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "#16A085", fontSize: 15 }}>
                    Turn right on SG Road in 200m
                  </p>
                  <p className="text-xs text-muted-foreground">Continue for 1.4 km</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-1 rounded-2xl p-4 text-center" style={{ background: "white", border: "1px solid rgba(139,115,85,0.1)" }}>
                <MapPin className="w-5 h-5 mx-auto mb-1" style={{ color: "#16A085" }} />
                <p className="text-xs text-muted-foreground">Next safe spot</p>
                <p style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 13, color: "#2C1810" }}>Police Post</p>
                <p className="text-xs" style={{ color: "#16A085" }}>0.3 km</p>
              </div>
              <div className="flex-1 rounded-2xl p-4 text-center" style={{ background: "white", border: "1px solid rgba(139,115,85,0.1)" }}>
                <Shield className="w-5 h-5 mx-auto mb-1" style={{ color: "#16A085" }} />
                <p className="text-xs text-muted-foreground">Safety score</p>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: 22, color: "#16A085" }}>A</p>
              </div>
              <div className="flex-1 rounded-2xl p-4 text-center" style={{ background: "white", border: "1px solid rgba(139,115,85,0.1)" }}>
                <Star className="w-5 h-5 mx-auto mb-1" style={{ color: "#D4860A" }} />
                <p className="text-xs text-muted-foreground">Verified by</p>
                <p style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 13, color: "#2C1810" }}>8 women</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Fixed Bottom CTAs ── */}
      {mode === "routes" && (
        <div
          className="fixed bottom-0 left-0 right-0 px-4 pb-24 pt-4"
          style={{
            background: "linear-gradient(to top, var(--background) 70%, transparent)",
          }}
        >
          <button
            onClick={startNavigation}
            className="w-full py-4 rounded-2xl text-white active:scale-95 transition-transform"
            style={{
              background: ROUTES[selectedRoute].gradeColor,
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: 16,
              boxShadow: `0 8px 24px ${ROUTES[selectedRoute].gradeColor}40`,
            }}
          >
            Start {ROUTES[selectedRoute].grade} Route · {ROUTES[selectedRoute].duration}
          </button>
        </div>
      )}

      {/* ── I Feel Unsafe (persistent during navigation) ── */}
      {mode === "navigating" && !iFeelUnsafeOpen && (
        <div
          className="fixed bottom-0 left-0 right-0 px-4 pb-24 pt-4 flex gap-3"
          style={{ background: "linear-gradient(to top, var(--background) 70%, transparent)" }}
        >
          <button
            onClick={() => setIFeelUnsafeOpen(true)}
            className="flex-1 py-4 rounded-2xl active:scale-95 transition-transform flex items-center justify-center gap-2"
            style={{
              background: "rgba(231,76,60,0.1)",
              border: "1.5px solid rgba(231,76,60,0.3)",
              color: "#E74C3C",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            <AlertTriangle className="w-4 h-4" />
            I Feel Unsafe
          </button>
          <button
            onClick={() => setArrived(true)}
            className="flex-1 py-4 rounded-2xl text-white active:scale-95 transition-transform flex items-center justify-center gap-2"
            style={{
              background: "#16A085",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            <CheckCircle className="w-4 h-4" />
            I've Arrived
          </button>
        </div>
      )}

      {/* ── I Feel Unsafe bottom sheet ── */}
      {iFeelUnsafeOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div
            className="rounded-t-3xl px-5 pt-6 pb-10"
            style={{ background: "white" }}
          >
            <div className="w-10 h-1 rounded-full mx-auto mb-6" style={{ background: "rgba(139,115,85,0.2)" }} />
            <h3
              className="mb-1 text-center"
              style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 500, color: "#2C1810" }}
            >
              You're not alone
            </h3>
            <p className="text-center text-sm text-muted-foreground mb-6" style={{ fontFamily: "var(--font-body)" }}>
              Choose what you need right now
            </p>

            <div className="space-y-3">
              <button
                onClick={() => setIFeelUnsafeOpen(false)}
                className="w-full rounded-2xl p-4 flex items-center gap-4 active:scale-98 transition-transform text-left"
                style={{ background: "rgba(22,160,133,0.08)", border: "1px solid rgba(22,160,133,0.2)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(22,160,133,0.15)" }}>
                  <Navigation className="w-5 h-5" style={{ color: "#16A085" }} />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "#16A085" }}>Take Safer Route</p>
                  <p className="text-xs text-muted-foreground">Reroute through safer streets</p>
                </div>
              </button>

              <button
                className="w-full rounded-2xl p-4 flex items-center gap-4 active:scale-98 transition-transform text-left"
                style={{ background: "rgba(255,184,77,0.1)", border: "1px solid rgba(255,184,77,0.25)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,184,77,0.2)" }}>
                  <Phone className="w-5 h-5" style={{ color: "#D4860A" }} />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "#D4860A" }}>Call Emergency Contact</p>
                  <p className="text-xs text-muted-foreground">Call Maa immediately</p>
                </div>
              </button>

              <button
                onClick={() => { setIFeelUnsafeOpen(false); }}
                className="w-full rounded-2xl p-4 flex items-center gap-4 active:scale-98 transition-transform text-left"
                style={{ background: "rgba(231,76,60,0.08)", border: "1px solid rgba(231,76,60,0.2)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(231,76,60,0.12)" }}>
                  <Shield className="w-5 h-5" style={{ color: "#E74C3C" }} />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-body)", fontWeight: 600, color: "#E74C3C" }}>Activate Emergency Mode</p>
                  <p className="text-xs text-muted-foreground">Alert contacts + call police</p>
                </div>
              </button>
            </div>

            <button
              onClick={() => setIFeelUnsafeOpen(false)}
              className="w-full mt-4 py-3 text-center text-sm text-muted-foreground"
              style={{ fontFamily: "var(--font-body)" }}
            >
              I'm okay, cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
