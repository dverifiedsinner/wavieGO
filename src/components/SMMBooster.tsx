import React, { useState } from "react";
import { Globe, Plus, Sparkles, TrendingUp, Compass, RefreshCw } from "lucide-react";
import { SocialBoost } from "../types";

interface SMMBoosterProps {
  campaigns: SocialBoost[];
  onAddCampaign: (platform: "instagram" | "tiktok" | "twitter" | "facebook", handle: string, count: number, cost: number) => void;
  nairaBalance: number;
}

export default function SMMBooster({
  campaigns,
  onAddCampaign,
  nairaBalance
}: SMMBoosterProps) {
  const [handle, setHandle] = useState("tunde_creative_agency");
  const [platform, setPlatform] = useState<"instagram" | "tiktok" | "twitter" | "facebook">("instagram");
  const [followersCount, setFollowersCount] = useState("500");
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const getPlatformMeta = (plat: string) => {
    switch (plat) {
      case "instagram": return { label: "Instagram", icon: "📸", color: "from-[#f09433] to-[#bc1888]", glow: "shadow-[0_0_15px_rgba(188,24,136,0.3)]" };
      case "tiktok": return { label: "TikTok", icon: "🎵", color: "from-[#000000] to-[#01f1e3]", glow: "shadow-[0_0_15px_rgba(1,241,227,0.3)]" };
      case "twitter": return { label: "Twitter / X", icon: "🐦", color: "from-blue-400 to-indigo-600", glow: "shadow-[0_0_15px_rgba(29,161,242,0.3)]" };
      default: return { label: "Facebook Page", icon: "👥", color: "from-[#3b5998] to-[#4c70ba]", glow: "shadow-[0_0_15px_rgba(59,89,152,0.3)]" };
    }
  };

  const getCostPerPlatformUnit = (plat: string) => {
    switch (plat) {
      case "instagram": return 5; // ₦5 per follower
      case "tiktok": return 4;
      case "twitter": return 6;
      default: return 3;
    }
  };

  const costPerFollower = getCostPerPlatformUnit(platform);
  const totalCost = Number(followersCount) * costPerFollower;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    const count = Number(followersCount);

    if (isNaN(count) || count <= 0) return;

    if (nairaBalance < totalCost) {
      alert(`Insufficient balance to afford NGN ${totalCost.toLocaleString()}`);
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      onAddCampaign(platform, handle, count, totalCost);
      setIsProcessing(false);
      setSuccessMsg(`🚀 SMM Launch active! Pipeline opened for ${handle} adding ${count} followers.`);
      setFollowersCount("500");
    }, 1500);
  };

  return (
    <div className="flex-1 bg-[#040812] p-6 overflow-y-auto scrollbar-none cyber-grid select-none relative font-sans">
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* COMPONENT HEADER */}
      <div className="mb-7 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="bg-pink-500/15 p-1.5 rounded-lg text-pink-400 border border-pink-500/20 shadow-[0_0_12px_rgba(236,72,153,0.15)]">
            <Globe className="w-5 h-5 animate-float-slow" />
          </span>
          <h2 className="text-base font-extrabold text-white uppercase tracking-wider font-mono">Social Boosting Dispatch Pipeline</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">Deploys target high-speed followers and page re-shares using integrated SMM API gateways</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LAUNCH ENGINE FORM */}
        <div className="lg:col-span-7 bg-[#070b15]/75 border border-slate-800/80 rounded-2xl p-5.5 relative z-10 glass-premium">
          <h3 className="text-xs font-extrabold text-pink-400 font-mono uppercase tracking-wider mb-4 flex items-center gap-1.5 border-b border-slate-800/60 pb-3">
            <TrendingUp className="w-4 h-4 text-pink-400" /> Start Custom Boosting campaign
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-slate-200">
            {/* Platform Selection */}
            <div>
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono block mb-2">Select Target Network</label>
              <div className="grid grid-cols-4 gap-2.5">
                {["instagram", "tiktok", "twitter", "facebook"].map((plat) => {
                  const meta = getPlatformMeta(plat);
                  const isSel = platform === plat;
                  return (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setPlatform(plat as any)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer relative ${
                        isSel
                          ? `bg-gradient-to-tr ${meta.color} border-transparent text-white scale-[1.03] ` + meta.glow
                          : "bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span className="block text-base">{meta.icon}</span>
                      <span className="block text-[9.5px] font-bold mt-1 font-mono tracking-tighter leading-none">{meta.label.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Profile handle */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono">Handler / Account link</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-500 font-bold">@</span>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 pl-7 text-xs text-white outline-none focus:border-pink-500 font-mono"
                  />
                </div>
              </div>

              {/* Followers count slider or input */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono">Quantity followers target</label>
                <input
                  type="number"
                  value={followersCount}
                  onChange={(e) => setFollowersCount(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-white outline-none focus:border-pink-500 font-mono"
                />
              </div>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-xs flex justify-between font-mono select-none">
              <span className="text-slate-500">Pipeline Budget Fee:</span>
              <span className="text-pink-400 font-bold">₦{totalCost.toLocaleString()} NGN</span>
            </div>

            {successMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs p-3 rounded-lg flex items-center gap-2 select-none">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing || !followersCount}
              className="w-full bg-pink-500 hover:bg-pink-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-black py-3 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] shadow-[0_0_15px_rgba(236,72,153,0.25)] text-xs uppercase cursor-pointer"
            >
              🚀 Allocate Budget & Start Pipeline
            </button>
          </form>
        </div>

        {/* ACTIVE RUNNING PIPELINES LIST */}
        <div className="lg:col-span-5 bg-[#070b15]/75 border border-[#1e293b]/50 rounded-2xl p-5.5 relative z-10 font-sans flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 font-mono flex items-center justify-between">
              <span>Running SMM campaigns</span>
              <span className="text-[11px] text-pink-400 font-mono">{campaigns.length} Active</span>
            </h3>

            {campaigns.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-4 text-center">No active marketing campaigns dispatching yet.</p>
            ) : (
              <div className="space-y-4 max-h-[290px] overflow-y-auto pr-0.5 scrollbar-none">
                {campaigns.map((bg) => {
                  const meta = getPlatformMeta(bg.platform);
                  return (
                    <div key={bg.id} className="p-3 bg-slate-900 border border-slate-850 rounded-xl text-xs space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-extrabold text-white flex items-center gap-1">
                          <span>{meta.icon}</span> @{bg.handle}
                        </span>
                        <span className={`text-[8.5px] px-1.5 py-0.5 rounded-sm font-black font-mono ` + (bg.status === "Completed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10" : "bg-blue-500/10 text-blue-400 border border-blue-500/15 animate-pulse")}>
                          {bg.status}
                        </span>
                      </div>
                      
                      <div className="flex justify-between text-[10px] text-slate-450 font-mono">
                        <span>Target: {bg.count} fans</span>
                        <span>Disp: {bg.progress}%</span>
                      </div>

                      {/* Neon progress track */}
                      <div className="w-full h-1.5 bg-slate-950 border border-slate-850 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-pink-500 to-teal-400 h-full rounded-full transition-all duration-1000"
                          style={{ width: `${bg.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-5 p-3.5 bg-slate-950/80 rounded-xl border border-slate-850 flex items-start gap-2">
            <Compass className="w-4.5 h-4.5 text-pink-400 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-450 leading-relaxed">
              SMM dispatchers simulate server pools dispatching social interactions safely. All operations are sandboxed inside Nigeria cellular compliance protocols.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
