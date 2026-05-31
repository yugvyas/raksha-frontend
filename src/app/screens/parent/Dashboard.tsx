import { Phone, Mic, MapPin, Battery, Leaf } from "lucide-react";

export function ParentDashboard() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="text-center mb-8 pt-4">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-4 flex items-center justify-center text-white text-4xl shadow-lg">
          P
        </div>
        <h1 className="text-4xl mb-2">Priya</h1>
        <p className="text-lg text-muted-foreground">Your daughter</p>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-3xl p-6 mb-6 shadow-md">
        <div className="text-center">
          <h2 className="text-2xl text-green-800 mb-2">She's okay ✅</h2>
          <p className="text-lg text-green-700">Last check-in: 6:45 PM today</p>
        </div>
      </div>

      <div className="bg-card rounded-3xl p-6 mb-6 shadow-md border border-border">
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-border">
            <span className="text-lg text-muted-foreground">Mood</span>
            <span className="text-xl">😊 Feeling great</span>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-border">
            <span className="text-lg text-muted-foreground flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Location
            </span>
            <span className="text-xl">Koramangala</span>
          </div>

          <div className="flex items-center justify-between py-3">
            <span className="text-lg text-muted-foreground flex items-center gap-2">
              <Battery className="w-5 h-5" />
              Battery
            </span>
            <span className="text-xl text-secondary">78%</span>
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <button className="w-full bg-gradient-to-r from-primary to-destructive text-white rounded-2xl py-5 shadow-lg active:scale-95 transition-transform">
          <span className="text-xl">Call her 📞</span>
        </button>

        <button className="w-full bg-gradient-to-r from-secondary to-accent text-white rounded-2xl py-5 shadow-lg active:scale-95 transition-transform">
          <span className="text-xl">Send voice note 🎙️</span>
        </button>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 border border-green-200 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center">
            <Leaf className="w-5 h-5 text-green-700" />
          </div>
          <h3 className="text-lg">Daily Peace 🌿</h3>
        </div>
        <p className="text-base text-foreground/80 leading-relaxed">
          "Trust is the foundation of love. By giving her space while staying connected,
          you're teaching her she can always come home."
        </p>
      </div>
    </div>
  );
}
