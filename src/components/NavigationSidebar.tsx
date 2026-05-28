import React from "react";
import {
  Bot,
  Wallet,
  CreditCard,
  Smartphone,
  Coins,
  Globe,
  FileText,
  Settings,
  UserCheck,
  LogOut
} from "lucide-react";
import { UserProfile } from "../types";

interface NavigationSidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  user: UserProfile;
  setShowKYCModal: (show: boolean) => void;
  handleLogout?: () => void;
}

export default function NavigationSidebar({
  activeTab,
  setActiveTab,
  user,
  setShowKYCModal,
  handleLogout
}: NavigationSidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", desc: "AI Assistant Engine", icon: Bot, color: "text-emerald-400 group-hover:text-emerald-300" },
    { id: "wallets", label: "Wallets Gate", desc: "Deposit & Outflows", icon: Wallet, color: "text-blue-400 group-hover:text-blue-300" },
    { id: "cards", label: "Virtual Cards", desc: "Prestige 3D cards", icon: CreditCard, color: "text-purple-400 group-hover:text-purple-300" },
    { id: "vtu", label: "Bills & VTU", desc: "Recharges & Bundles", icon: Smartphone, color: "text-teal-400 group-hover:text-teal-300" },
    { id: "crypto", label: "Crypto Swaps", desc: "Brokerage rate desk", icon: Coins, color: "text-orange-400 group-hover:text-orange-300" },
    { id: "smm", label: "SMM Booster", desc: "Marketing dispatch", icon: Globe, color: "text-pink-400 group-hover:text-pink-300" },
    { id: "ledger", label: "Audited Ledger", desc: "Search accounts list", icon: FileText, color: "text-slate-300 group-hover:text-slate-100" },
    { id: "admin", label: "Back-Office", desc: "Provider pipelines", icon: Settings, color: "text-amber-400 group-hover:text-amber-300" }
  ];

  return (
    <aside className="w-full xl:w-72 bg-[#090e18]/80 border-r border-slate-800/80 flex flex-col p-5 shrink-0 select-none relative z-10 font-sans glass-dark-hologram">
      {/* 3D ambient aura inside the sidebar */}
      <div className="absolute -left-10 top-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute -right-10 bottom-20 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Logo Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800/60 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-tr from-[#02c39a] to-[#028090] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-[0_0_15px_rgba(2,195,154,0.3)] border border-teal-500/20">
            W
          </div>
          <div>
            <span className="font-extrabold text-white text-base tracking-tight block leading-tight">WavieBank</span>
            <span className="text-[9px] text-[#02c39a] font-mono font-bold tracking-widest uppercase block mt-0.5">3D Digital Core</span>
          </div>
        </div>

        {/* Live Indicator */}
        <div className="flex items-center gap-1.5 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
          </span>
          <span className="text-[8.5px] font-bold text-emerald-400 uppercase font-mono tracking-wide">Live</span>
        </div>
      </div>

      {/* Navigation menu elements */}
      <div className="space-y-1.5 flex-1 overflow-y-auto scrollbar-none pr-0.5 relative z-10">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left group flex items-center gap-3.5 px-3 py-3 rounded-xl transition-all duration-300 relative ${
                isActive
                  ? "bg-gradient-to-r from-teal-500/15 to-indigo-500/10 border border-teal-500/30 shadow-[0_0_20px_rgba(20,184,166,0.12)] translate-x-1"
                  : "hover:bg-slate-800/40 border border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {/* Highlight line on active item */}
              {isActive && (
                <span className="absolute left-0 top-3 bottom-3 w-[3px] bg-gradient-to-b from-[#02c39a] to-teal-400 rounded-r-md"></span>
              )}

              <div
                className={`p-1.5 rounded-lg transition-transform duration-300 ${
                  isActive ? "bg-teal-500/20 text-[#02c39a]" : "bg-slate-800/40 " + item.color
                } group-hover:scale-110`}
              >
                <IconComponent className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0">
                <span
                  className={`block text-xs font-bold leading-tight ${
                    isActive ? "text-white" : "text-slate-300 group-hover:text-white"
                  }`}
                >
                  {item.label}
                </span>
                <span className="block text-[9px] text-slate-500 font-normal leading-none mt-0.5 tracking-tight uppercase font-mono">
                  {item.desc}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* User Footer with Tier upgraded system */}
      <div className="mt-auto pt-4 border-t border-slate-800/65 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={user.profilePic || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"}
              alt={user.name}
              className="w-8.5 h-8.5 rounded-full object-cover border border-teal-500/30 shadow-sm"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <span className="block text-[11px] font-bold text-white uppercase tracking-tight truncate leading-tight">
                {user.name}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`text-[7.5px] font-black uppercase tracking-wider px-1 rounded-sm leading-none py-0.5 ${
                    user.kycLevel === 3
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20"
                      : user.kycLevel === 2
                      ? "bg-blue-500/20 text-blue-400 border border-blue-500/20"
                      : "bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse"
                  }`}
                >
                  Tier {user.kycLevel}
                </span>
                <span className="text-[9px] text-slate-500 font-medium truncate">Lagos, NG</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {user.kycLevel < 3 && (
              <button
                onClick={() => setShowKYCModal(true)}
                className="bg-teal-500 hover:bg-teal-400 text-slate-950 text-[10px] font-extrabold px-2 py-1.5 rounded-lg flex items-center gap-1 transition-all shadow-[0_0_12px_rgba(20,184,166,0.25)] cursor-pointer hover:scale-105"
                title="Secure BVN/NIN for tier expansions"
              >
                <UserCheck className="w-3 h-3" /> Lift Limits
              </button>
            )}

            {handleLogout && (
              <button
                onClick={handleLogout}
                className="p-1.5 bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/15 text-rose-450 hover:text-rose-400 rounded-lg transition-all cursor-pointer"
                title="Secure Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
