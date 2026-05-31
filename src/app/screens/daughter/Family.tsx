import { useState } from "react";
import { Heart, Mic, Play, Send, Calendar, Smile, Image as ImageIcon } from "lucide-react";

export function DaughterFamily() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [foodCaption, setFoodCaption] = useState("");

  const voiceNotes = [
    {
      from: "Maa",
      duration: "0:45",
      time: "Today, 9:30 AM",
      message: "Beta, did you have breakfast? Take care...",
    },
    {
      from: "Papa",
      duration: "1:12",
      time: "Yesterday, 8:15 PM",
      message: "How was your day? Call us when you're free",
    },
    {
      from: "You",
      duration: "0:38",
      time: "Yesterday, 7:00 PM",
      message: "I'm doing great! College was fun today",
    },
  ];

  const moods = [
    { emoji: "😊", label: "Happy", shared: true, when: "Today" },
    { emoji: "💪", label: "Confident", shared: false, when: "Yesterday" },
    { emoji: "📚", label: "Studying", shared: true, when: "2 days ago" },
  ];

  return (
    <div className="min-h-screen bg-background p-4 pb-6">
      <header className="mb-6 pt-2">
        <h1 className="mb-2">Family Connection</h1>
        <p className="text-sm text-muted-foreground">
          Stay close to those who love you most
        </p>
      </header>

      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-5 mb-6 border border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
            <Heart className="w-7 h-7" />
          </div>
          <div className="flex-1">
            <h3 className="mb-0.5">Connection Status</h3>
            <p className="text-sm text-secondary">Your parents feel peaceful today</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-xl p-3 text-center">
            <p className="text-xs text-muted-foreground mb-1">Last check-in</p>
            <p className="text-sm">Today, 6:45 PM</p>
          </div>
          <div className="bg-card rounded-xl p-3 text-center">
            <p className="text-xs text-muted-foreground mb-1">Streak</p>
            <p className="text-sm">12 days 🔥</p>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-2xl p-5 mb-6 shadow-md border border-border">
        <div className="flex items-center gap-2 mb-4">
          <Smile className="w-5 h-5 text-primary" />
          <h3>Mood Updates</h3>
        </div>
        <div className="space-y-2">
          {moods.map((mood, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-muted rounded-xl"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{mood.emoji}</span>
                <div>
                  <p className="text-sm">{mood.label}</p>
                  <p className="text-xs text-muted-foreground">{mood.when}</p>
                </div>
              </div>
              {mood.shared && (
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  Shared
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="mb-3 flex items-center gap-2">
          <Mic className="w-5 h-5 text-secondary" />
          Voice Notes
        </h2>
        <div className="space-y-3 mb-4">
          {voiceNotes.map((note, index) => (
            <div
              key={index}
              className={`rounded-2xl p-4 ${
                note.from === "You"
                  ? "bg-primary/10 ml-8"
                  : "bg-card border border-border mr-8"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm mb-0.5">{note.from}</p>
                  <p className="text-xs text-muted-foreground">{note.time}</p>
                </div>
                <button className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary" />
                </button>
              </div>
              <p className="text-sm text-muted-foreground italic">"{note.message}"</p>
              <p className="text-xs text-muted-foreground mt-1">{note.duration}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#FFF4E0] rounded-2xl p-5 mb-4 shadow-sm border border-[#FFE4B3]">
          <h3 className="mb-4">Today's Plate 🍱</h3>
          <p className="text-sm text-muted-foreground mb-4">Share what you ate today</p>

          <label className="block mb-3 cursor-pointer">
            <div className="bg-white/60 rounded-2xl border-2 border-dashed border-[#FFD699] hover:border-accent transition-colors min-h-[160px] flex items-center justify-center">
              <div className="text-center p-6">
                <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3">
                  <ImageIcon className="w-7 h-7 text-accent" />
                </div>
                <p className="text-sm text-foreground mb-1">Tap to add photo</p>
                <p className="text-xs text-muted-foreground">Optional, but it makes them smile</p>
              </div>
            </div>
            <input type="file" accept="image/*" className="hidden" />
          </label>

          <input
            type="text"
            placeholder="What did you have? (optional)"
            value={foodCaption}
            onChange={(e) => setFoodCaption(e.target.value)}
            className="w-full bg-white/60 border border-[#FFD699] rounded-xl px-4 py-2.5 mb-3 outline-none focus:border-accent transition-colors text-sm placeholder:text-muted-foreground"
          />

          <button
            onClick={() => {
              alert("Food photo shared with family!");
              setFoodCaption("");
            }}
            className="bg-primary text-white rounded-xl px-5 py-2 text-sm active:scale-95 transition-transform shadow-sm hover:shadow-md"
          >
            <Send className="w-3.5 h-3.5 inline mr-1.5" />
            Share
          </button>
        </div>

        <div className="bg-card rounded-2xl p-4 border-2 border-dashed border-border">
          {!isRecording ? (
            <button
              onClick={() => setIsRecording(true)}
              className="w-full flex items-center justify-center gap-3 py-3 text-primary"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Mic className="w-6 h-6" />
              </div>
              <span>Record a voice note for family</span>
            </button>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-3 animate-pulse">
                <Mic className="w-8 h-8 text-destructive" />
              </div>
              <p className="text-sm mb-1">Recording...</p>
              <p className="text-2xl text-primary mb-4">0:{recordingDuration.toString().padStart(2, "0")}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsRecording(false)}
                  className="flex-1 bg-muted text-foreground rounded-xl py-2"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setIsRecording(false);
                    alert("Voice note sent to family!");
                  }}
                  className="flex-1 bg-primary text-white rounded-xl py-2 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-card rounded-2xl p-5 shadow-md border border-border">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5 text-accent" />
          <h3>Daily Rituals</h3>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-muted rounded-xl">
            <span className="text-sm">Morning check-in</span>
            <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
              ✓ Done
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-muted rounded-xl">
            <span className="text-sm">Evening check-in</span>
            <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
              ✓ Done
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-muted rounded-xl">
            <span className="text-sm">Share mood</span>
            <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
              Pending
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
