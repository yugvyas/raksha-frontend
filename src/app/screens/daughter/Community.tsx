import { useState } from "react";
import { AlertCircle, MapPin, Clock, TrendingUp, Flag } from "lucide-react";

export function DaughterCommunity() {
  const [showReportForm, setShowReportForm] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const recentReports = [
    {
      type: "harassment",
      location: "Near Central Mall",
      time: "2 hours ago",
      description: "Group of men following women",
      verified: true,
    },
    {
      type: "unsafe_area",
      location: "Old Market Road",
      time: "5 hours ago",
      description: "Poor lighting and isolated area after 8 PM",
      verified: true,
    },
    {
      type: "positive",
      location: "University Campus",
      time: "1 day ago",
      description: "Security patrol added, feels much safer now",
      verified: false,
    },
    {
      type: "harassment",
      location: "Bus Stop #47",
      time: "2 days ago",
      description: "Inappropriate comments from bus conductor",
      verified: true,
    },
  ];

  const reportTypes = [
    { id: "harassment", label: "Harassment", icon: AlertCircle },
    { id: "unsafe", label: "Unsafe Area", icon: MapPin },
    { id: "positive", label: "Safe Spot", icon: Flag },
  ];

  return (
    <div className="min-h-screen bg-background p-4 pb-6">
      <header className="mb-4 pt-2">
        <h1 className="mb-2">Community Safety</h1>
        <p className="text-sm text-muted-foreground">
          Together we make our city safer
        </p>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {["All", "Warning", "Alert", "Emergency", "Verified"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
              activeFilter === filter
                ? "bg-primary text-white shadow-md"
                : "bg-transparent text-foreground border-2 border-border hover:border-primary"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl p-5 mb-6 border border-border">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="mb-1">Safety Heatmap</h3>
            <p className="text-xs text-muted-foreground">Real-time community data</p>
          </div>
          <TrendingUp className="w-6 h-6 text-secondary" />
        </div>
        <div className="flex gap-4 mt-4">
          <div className="flex-1 bg-card rounded-xl p-3 text-center">
            <p className="text-2xl text-secondary mb-1">127</p>
            <p className="text-xs text-muted-foreground">Reports this week</p>
          </div>
          <div className="flex-1 bg-card rounded-xl p-3 text-center">
            <p className="text-2xl text-primary mb-1">3,489</p>
            <p className="text-xs text-muted-foreground">Active members</p>
          </div>
        </div>
      </div>

      {!showReportForm ? (
        <button
          onClick={() => setShowReportForm(true)}
          className="w-full bg-primary text-white rounded-2xl py-4 mb-6 active:scale-95 transition-transform shadow-lg"
        >
          Report an Incident or Area
        </button>
      ) : (
        <div className="bg-card rounded-2xl p-5 mb-6 shadow-md border border-border">
          <h3 className="mb-4">Anonymous Report</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm mb-2">Type of Report</label>
              <div className="grid grid-cols-3 gap-2">
                {reportTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      className="bg-muted rounded-xl p-3 hover:bg-primary/10 transition-colors"
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1 text-foreground" />
                      <p className="text-xs">{type.label}</p>
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <label className="block text-sm mb-2">Location</label>
              <input
                type="text"
                placeholder="Where did this happen?"
                className="w-full bg-input-background border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Description</label>
              <textarea
                placeholder="What happened? (optional)"
                rows={3}
                className="w-full bg-input-background border border-border rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowReportForm(false)}
                className="flex-1 bg-muted text-foreground rounded-xl py-3"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowReportForm(false);
                  alert("Report submitted anonymously. Thank you for keeping our community safe.");
                }}
                className="flex-1 bg-primary text-white rounded-xl py-3"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      <div>
        <h2 className="mb-3">Recent Reports</h2>
        <div className="space-y-3">
          {recentReports.map((report, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-4 border border-border shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    report.type === "positive"
                      ? "bg-secondary/10"
                      : "bg-destructive/10"
                  }`}
                >
                  {report.type === "positive" ? (
                    <Flag className="w-5 h-5 text-secondary" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-destructive" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm">{report.location}</h3>
                    {report.verified && (
                      <span className="text-xs bg-secondary/10 text-secondary px-2 py-0.5 rounded-full">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {report.description}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {report.time}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
