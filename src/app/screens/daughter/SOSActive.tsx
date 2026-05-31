import { Shield, CheckCircle, Clock, MapPin } from "lucide-react";

export function SOSActive() {
  const handleCancelSOS = () => {
    if (confirm("Are you sure you are safe? This will cancel the emergency alert.")) {
      alert("SOS cancelled. Your contacts have been notified that you are safe.");
      window.history.back();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-destructive flex flex-col p-6 text-white">
      <div className="flex-1 flex flex-col">
        <div className="text-center pt-8 mb-12">
          <h1 className="text-4xl mb-2">SOS ACTIVE</h1>
          <p className="text-lg text-white/90">Help is on the way</p>
        </div>

        <div className="flex items-center justify-center mb-12">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 rounded-full bg-white/20 animate-ping" style={{ animationDuration: '2s' }} />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-56 h-56 rounded-full bg-white/30 animate-ping" style={{ animationDuration: '1.5s', animationDelay: '0.3s' }} />
            </div>

            <div className="relative w-48 h-48 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center">
              <Shield className="w-20 h-20 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 flex-shrink-0" />
            <span className="text-lg">Mom notified</span>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 flex-shrink-0" />
            <span className="text-lg">Dad notified</span>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 flex-shrink-0 animate-pulse" />
            <span className="text-lg">Calling 112...</span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6 flex-shrink-0" />
            <span className="text-lg">Broadcasting location</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleCancelSOS}
        className="w-full bg-white text-primary rounded-full py-5 shadow-2xl active:scale-95 transition-transform"
      >
        <span className="text-lg">I AM SAFE — Cancel SOS</span>
      </button>
    </div>
  );
}
