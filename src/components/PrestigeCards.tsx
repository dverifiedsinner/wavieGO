import React from "react";
import { CreditCard, Plus, Lock, Unlock, ShieldAlert, Sparkles, LogOut, ArrowUpDown } from "lucide-react";
import { VirtualCard } from "../types";

interface PrestigeCardsProps {
  cards: VirtualCard[];
  onIssueClick: () => void;
  onToggleFreeze: (id: string, currentlyFrozen: boolean) => void;
  nairaBalance: number;
}

export default function PrestigeCards({
  cards,
  onIssueClick,
  onToggleFreeze,
  nairaBalance
}: PrestigeCardsProps) {
  return (
    <div className="flex-1 bg-[#040812] p-6 overflow-y-auto scrollbar-none cyber-grid select-none relative font-sans">
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER BLOCK */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7 pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-500/15 p-1.5 rounded-lg text-purple-400 border border-purple-500/20 shadow-[0_0_12px_rgba(168,85,247,0.15)]">
              <CreditCard className="w-5 h-5" />
            </span>
            <h2 className="text-base font-extrabold text-white uppercase tracking-wider font-mono">Prestige 3D Virtual Cards</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">Check credentials, toggle carrier freeze codes, and generate international USD debit cards</p>
        </div>

        <button
          onClick={onIssueClick}
          className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-black py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-105 shadow-[0_0_15px_rgba(168,85,247,0.3)] cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Generate Prestige USD Card
        </button>
      </div>

      {/* THREE-DIMENSIONAL COIL CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {cards.length === 0 ? (
          <div className="col-span-full border-2 border-dashed border-slate-800 rounded-3xl p-10 text-center bg-slate-900/15 relative">
            <CreditCard className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-slate-300">No prestige international card created</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Generate high-limit card profiles connected directly with Evolve & Sudo pipelines instantly.</p>
            <button
              onClick={onIssueClick}
              className="text-xs text-purple-400 hover:underline mt-4 font-bold"
            >
              Issue Virtual Dollar Card Now
            </button>
          </div>
        ) : (
          cards.map((card) => {
            const usagePercent = Math.round((card.spent / card.limit) * 100) || 0;
            return (
              <div
                key={card.id}
                className="perspective-1000 relative"
              >
                {/* 3D TILT BODY */}
                <div
                  className={`card-3d-tilt relative h-[210px] w-full rounded-[26px] p-5.5 text-white overflow-hidden shadow-2xl flex flex-col justify-between border ${
                    card.frozen
                      ? "bg-gradient-to-tr from-[#1e293b] via-[#334155] to-[#475569] border-slate-700/40"
                      : "bg-gradient-to-tr from-[#020509] via-[#0d1520] to-[#1e293b] border-slate-800"
                  }`}
                >
                  <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

                  {/* Top line identifier */}
                  <div className="flex justify-between items-start relative z-10">
                    <div>
                      <span className="text-[8px] font-black tracking-widest uppercase opacity-65 font-mono">Wavie Prestige Elite</span>
                      <h4 className="text-xs font-extrabold text-purple-300 mt-1 font-mono">{card.label}</h4>
                    </div>
                    <span className="text-[10px] font-extrabold tracking-wider uppercase bg-white/5 border border-white/10 px-2.5 py-0.5 rounded italic font-mono">
                      {card.brand}
                    </span>
                  </div>

                  {/* Physical Gold Integrated Microchip */}
                  <div className="flex items-center justify-between relative z-10">
                    <div className="w-8.5 h-6.5 bg-gradient-to-tr from-yellow-150 via-amber-400 to-amber-700 rounded-md shadow-inner relative overflow-hidden flex flex-col justify-between p-0.5 border border-amber-600/30">
                      <div className="flex justify-between">
                        <span className="border-r border-b border-amber-950/25 w-3.5 h-2.5 block"></span>
                        <span className="border-l border-b border-amber-950/25 w-3.5 h-2.5 block"></span>
                      </div>
                      <span className="border-t border-amber-950/25 h-2 block"></span>
                    </div>

                    <div className="text-right">
                      <span className="text-[8px] opacity-65 font-mono uppercase block leading-none">Limit Balance</span>
                      <span className="text-sm font-bold font-mono text-white mt-1 block">
                        ${card.balance.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Card Number block with spacely layout */}
                  <p className="text-sm font-semibold font-mono tracking-[0.22em] text-[#00f5d4] drop-shadow-[0_0_8px_rgba(0,245,212,0.2)] select-all leading-none my-1 relative z-10">
                    {card.cardNumber}
                  </p>

                  {/* Under block holder, date, action buttons */}
                  <div className="flex justify-between items-end relative z-10 border-t border-slate-800/60 pt-2.5">
                    <div>
                      <span className="text-[7.5px] opacity-50 uppercase font-mono block leading-none">Holder</span>
                      <span className="text-[10px] font-bold text-white mt-0.5 uppercase tracking-wide block max-w-[130px] truncate">Tunde Williams</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <span className="text-[7.5px] opacity-50 uppercase font-mono block leading-none">Valid / CVV</span>
                        <span className="text-[10px] font-mono font-bold text-slate-200 mt-0.5 block">{card.expiry} • {card.cvv}</span>
                      </div>

                      <button
                        onClick={() => onToggleFreeze(card.id, card.frozen)}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                          card.frozen
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                            : "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20"
                        }`}
                        title={card.frozen ? "Tap to quick unfreeze" : "Tap to freeze card sessions"}
                      >
                        {card.frozen ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {/* FROZEN OVERLAY GLASS */}
                  {card.frozen && (
                    <div className="absolute inset-0 bg-[#020509]/92 backdrop-blur-[3px] flex flex-col items-center justify-center rounded-[26px] z-20">
                      <div className="w-9 h-9 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/20 text-red-400 mb-1.5 shadow-[0_0_12px_rgba(239,68,68,0.2)]">
                        <Lock className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#ef4444] font-mono">Card Session Frozen</span>
                      <button
                        onClick={() => onToggleFreeze(card.id, true)}
                        className="text-[9.5px] font-bold text-teal-400 hover:text-teal-300 underline mt-1.5 cursor-pointer"
                      >
                        Secure Instantly Unfreeze
                      </button>
                    </div>
                  )}

                </div>

                {/* OVERVIEW SPEC CARD DETAILS UNDER THE COIL */}
                <div className="bg-[#070b15]/60 border border-slate-800/80 rounded-b-2xl p-4 mt-[-15px] pt-[25px] relative z-0 shadow-inner">
                  <div className="flex justify-between items-center text-[10.5px] mb-1.5">
                    <span className="text-slate-400 font-medium">Monthly budget limit use:</span>
                    <span className="font-mono text-slate-200 font-bold">{usagePercent}% scale</span>
                  </div>
                  
                  {/* Glowing progress trail bar */}
                  <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        usagePercent > 85 ? "bg-rose-500" : "bg-gradient-to-r from-purple-500 to-[#00f5d4]"
                      }`}
                      style={{ width: `${Math.min(usagePercent, 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between text-[9px] text-slate-500 mt-2 font-mono">
                    <span>Spent: ${card.spent.toLocaleString()}</span>
                    <span>Remaining: ${card.balance.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* COMPLIANCE WARNING */}
      <footer className="mt-8 p-4 bg-slate-950/60 border border-slate-800/85 rounded-2xl flex items-start gap-3 max-w-2xl select-none">
        <ShieldAlert className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-slate-350 uppercase tracking-wide font-mono">Prestige Visa/Mastercard Standards</h4>
          <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
            Prestige card limits require Tier 3 verified identity indicators. Generation fee (₦1,500) will deduct instantly. Swapping card provider gateways from ClubKonnect or Sudo terminals updates card bin numbers in real-time.
          </p>
        </div>
      </footer>
    </div>
  );
}
