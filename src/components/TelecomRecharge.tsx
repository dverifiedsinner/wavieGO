import React, { useState } from "react";
import { Smartphone, Zap, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { VTUPurchase } from "../types";

interface TelecomRechargeProps {
  vtuHistory: VTUPurchase[];
  onPurchase: (phone: string, carrier: string, service: "airtime" | "data", amount: number) => void;
  nairaBalance: number;
}

export default function TelecomRecharge({
  vtuHistory,
  onPurchase,
  nairaBalance
}: TelecomRechargeProps) {
  const [phoneNumber, setPhoneNumber] = useState("+234 812 345 6789");
  const [selectedCarrier, setSelectedCarrier] = useState<"MTN" | "Airtel" | "Glo" | "9mobile">("MTN");
  const [serviceType, setServiceType] = useState<"airtime" | "data">("airtime");
  const [rechargeAmount, setRechargeAmount] = useState("2000");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const carriers = [
    { name: "MTN", logo: "🟡", color: "from-yellow-400 to-amber-500", glow: "shadow-[0_0_15px_rgba(245,158,11,0.25)]" },
    { name: "Airtel", logo: "🔴", color: "from-rose-500 to-red-600", glow: "shadow-[0_0_15px_rgba(225,29,72,0.25)]" },
    { name: "Glo", logo: "🟢", color: "from-emerald-500 to-green-600", glow: "shadow-[0_0_15px_rgba(16,185,129,0.25)]" },
    { name: "9mobile", logo: "🟢", color: "from-teal-500 to-emerald-600", glow: "shadow-[0_0_15px_rgba(20,184,166,0.25)]" }
  ];

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const amt = Number(rechargeAmount);

    if (isNaN(amt) || amt <= 0) {
      setErrorMessage("Enter a valid recharge amount");
      return;
    }

    if (nairaBalance < amt) {
      setErrorMessage(`Insufficient Naira balance (₦${nairaBalance.toLocaleString()}) to allocate NGN ${amt.toLocaleString()}`);
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      onPurchase(phoneNumber, selectedCarrier, serviceType, amt);
      setIsProcessing(false);
      setRechargeAmount("");
    }, 1800);
  };

  return (
    <div className="flex-1 bg-[#040812] p-6 overflow-y-auto scrollbar-none cyber-grid select-none relative font-sans">
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER SECTION */}
      <div className="mb-7 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="bg-teal-500/15 p-1.5 rounded-lg text-teal-400 border border-teal-500/20 shadow-[0_0_12px_rgba(20,184,166,0.15)]">
            <Smartphone className="w-5 h-5" />
          </span>
          <h2 className="text-base font-extrabold text-white uppercase tracking-wider font-mono">Telecommunications & VTU Node</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">Dispatches airtime or premium internet bundle codes instantly via integrated sandbox networks</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* RECHARGE PANEL */}
        <div className="lg:col-span-7 bg-[#070b15]/75 border border-slate-800/80 rounded-2xl p-5.5 relative z-10 font-sans glass-premium">
          <h3 className="text-xs font-extrabold text-[#02c39a] font-mono uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-[#02c39a]" /> Instant Recharge Dispatch
          </h3>

          <form onSubmit={handleDispatch} className="space-y-4 text-slate-200">
            {/* Carrier selector grids */}
            <div>
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono block mb-2">Select Carrier Channel</label>
              <div className="grid grid-cols-4 gap-2.5">
                {carriers.map((car) => {
                  const isSel = selectedCarrier === car.name;
                  return (
                    <button
                      key={car.name}
                      type="button"
                      onClick={() => setSelectedCarrier(car.name as any)}
                      className={`p-3.5 rounded-xl border text-center transition-all cursor-pointer relative ${
                        isSel
                          ? `bg-gradient-to-tr ${car.color} border-transparent text-white scale-[1.03] ` + car.glow
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                      }`}
                    >
                      <span className="block text-base">{car.logo}</span>
                      <span className="block text-[10px] font-extrabold block mt-1 font-mono">{car.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Service Type select buttons */}
            <div>
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono block mb-2">Service Allocation</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setServiceType("airtime")}
                  className={`p-3 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                    serviceType === "airtime"
                      ? "bg-teal-500/15 border-teal-500/30 text-[#02c39a] shadow-[0_0_12px_rgba(20,184,166,0.1)]"
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  }`}
                >
                  📞 Direct Airtime Credit
                </button>
                <button
                  type="button"
                  onClick={() => setServiceType("data")}
                  className={`p-3 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                    serviceType === "data"
                      ? "bg-teal-500/15 border-teal-500/30 text-[#02c39a] shadow-[0_0_12px_rgba(20,184,166,0.1)]"
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  }`}
                >
                  🌐 Internet Data Bundles
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Recipient number */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono">Recipient cellular No</label>
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-white outline-none focus:border-teal-500 font-mono"
                />
              </div>

              {/* Amount */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono">Recharge Value (NGN)</label>
                <input
                  type="number"
                  value={rechargeAmount}
                  onChange={(e) => setRechargeAmount(e.target.value)}
                  placeholder="e.g. 1500"
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-white outline-none focus:border-teal-500 font-mono"
                />
              </div>
            </div>

            {errorMessage && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs p-3 rounded-lg flex items-center gap-2 select-none">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing || !rechargeAmount}
              className="w-full bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-black py-3 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] shadow-[0_0_15px_rgba(20,184,166,0.25)] text-xs uppercase cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> dispatching signals...
                </>
              ) : (
                <>
                  🚀 Confirm & Dispatch VTU Credit
                </>
              )}
            </button>
          </form>
        </div>

        {/* RECHARGE HISTORY LEDGER */}
        <div className="lg:col-span-5 bg-[#070b15]/75 border border-slate-800/80 rounded-2xl p-5.5 relative z-10 font-sans flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 font-mono">Cellular logs list</h3>
            
            {vtuHistory.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-4 text-center">No telecommunication logs list registered yet.</p>
            ) : (
              <div className="space-y-3 max-h-[290px] overflow-y-auto pr-0.5 scrollbar-none">
                {vtuHistory.map((vt) => (
                  <div key={vt.id} className="p-3 bg-slate-900 border border-slate-850 rounded-xl text-xs flex justify-between items-center hover:border-slate-800/90 transition-colors">
                    <div>
                      <p className="font-extrabold text-white leading-tight font-mono">{vt.provider} • {vt.service.toUpperCase()}</p>
                      <p className="text-[10px] text-slate-500 mt-1">{vt.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-extrabold text-teal-400 font-mono">₦{vt.amount.toLocaleString()}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5 flex items-center justify-end gap-1 font-mono">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Dispatched
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 p-3.5 bg-slate-950/80 rounded-xl border border-slate-850">
            <span className="text-[9px] font-extrabold bg-[#02c39a]/10 border border-[#02c39a]/20 text-[#02c39a] font-mono px-1.5 py-0.5 rounded tracking-wide leading-none uppercase">Carrier Pipeline</span>
            <p className="text-[10.5px] text-slate-450 mt-2 leading-relaxed font-sans">
              All recharges pass sandboxed verification checkpoints. Swap active billing hubs inside Admin panel configurations.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
