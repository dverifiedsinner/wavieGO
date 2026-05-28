import React, { useState } from "react";
import { Wallet, Plus, Info, RefreshCw, Smartphone, DollarSign, ArrowUpDown } from "lucide-react";
import { NairaWallet, DollarWallet } from "../types";

interface WalletsVaultProps {
  nairaWallet: NairaWallet;
  dollarWallet: DollarWallet;
  onDeposit: (wallet: "naira" | "dollar", amount: number) => void;
}

export default function WalletsVault({
  nairaWallet,
  dollarWallet,
  onDeposit
}: WalletsVaultProps) {
  const [depositWalletType, setDepositWalletType] = useState<"naira" | "dollar">("naira");
  const [depositAmtVal, setDepositAmtVal] = useState("50000");
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedMsg, setCompletedMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCompletedMsg(null);
    const amt = Number(depositAmtVal);

    if (isNaN(amt) || amt <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      onDeposit(depositWalletType, amt);
      setIsProcessing(false);
      setCompletedMsg(`🎉 Simulated transfer complete! Injected ${depositWalletType === "naira" ? "₦" : "$"}${amt.toLocaleString()} successfully.`);
      setDepositAmtVal("");
    }, 1200);
  };

  return (
    <div className="flex-1 bg-[#040812] p-6 overflow-y-auto scrollbar-none cyber-grid select-none relative font-sans">
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER SECTION */}
      <div className="mb-7 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="bg-blue-500/15 p-1.5 rounded-lg text-blue-400 border border-blue-500/20 shadow-[0_0_12px_rgba(59,130,246,0.15)]">
            <Wallet className="w-5 h-5 animate-float-slow" />
          </span>
          <h2 className="text-base font-extrabold text-white uppercase tracking-wider font-mono">Simulated Digital Wallets Vault</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">Check verified balances and simulate instant wire deposits directly inside target vaults</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* WALLET BALANCES SECTION */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* NGN CARD */}
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-tr from-[#051f18] via-[#0b3d30] to-[#125845] p-6 border border-emerald-500/20 hover:border-emerald-500/35 shadow-xl transition-all duration-300 card-3d-tilt">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-emerald-400/5 rounded-full blur-2xl"></div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#00f5d4] bg-emerald-500/15 border border-emerald-500/20 px-2.5 py-1 rounded-md font-mono">
                🇳🇬 Naira Account Wallet
              </span>
              <span className="text-[9px] bg-white/10 text-white font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded leading-none">
                Active core
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-4 leading-none font-sans">Available Vault Balance</p>
            <h3 className="text-3xl sm:text-4xl font-black font-mono text-white mt-1.5 leading-none">
              ₦{nairaWallet.balance.toLocaleString()}
              <span className="text-[19px] text-[#00f5d4] font-normal font-mono">.00</span>
            </h3>
            
            <div className="mt-6 pt-3.5 border-t border-white/10 flex justify-between items-center text-[10px] text-slate-350 font-mono leading-none">
              <span>Account No: {nairaWallet.accountNumber}</span>
              <span className="truncate max-w-[170px]">{nairaWallet.bankName}</span>
            </div>
          </div>

          {/* USD CARD */}
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-tr from-[#08182d] via-[#102d51] to-[#1d4a80] p-6 border border-blue-500/20 hover:border-blue-500/35 shadow-xl transition-all duration-300 card-3d-tilt">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl"></div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-300 bg-blue-500/15 border border-blue-500/20 px-2.5 py-1 rounded-md font-mono">
                🇺🇸 Dollar USA Wallet
              </span>
              <span className="text-[9px] bg-white/10 text-white font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded leading-none">
                Prestige Global
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-4 leading-none font-sans">Available Vault Balance</p>
            <h3 className="text-3xl sm:text-4xl font-black font-mono text-white mt-1.5 leading-none">
              ${dollarWallet.balance.toLocaleString()}
              <span className="text-[19px] text-blue-300 font-normal font-mono">.00</span>
            </h3>
            
            <div className="mt-6 pt-3.5 border-t border-white/10 flex justify-between items-center text-[10px] text-slate-350 font-mono leading-none">
              <span>Routing No: {dollarWallet.routingNumber}</span>
              <span className="truncate max-w-[170px] uppercase">{dollarWallet.bankPartner.replace("Wavie ", "")}</span>
            </div>
          </div>

        </div>

        {/* INJECT DEPOSIT FORM COGNITIVE CHECK */}
        <div className="lg:col-span-5 bg-[#070b15]/75 border border-slate-800/80 rounded-2xl p-5 relative z-10 font-sans flex flex-col justify-between glass-premium">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-xs font-extrabold text-[#02c39a] font-mono uppercase tracking-wider flex items-center gap-1">
              <Plus className="w-4 h-4 text-[#02c39a]" /> Fund Wallet Simulator
            </h3>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono block mb-2">Select Target Vault</label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDepositWalletType("naira")}
                  className={`p-3 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                    depositWalletType === "naira"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)]"
                      : "bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  🇳🇬 Naira (NGN)
                </button>
                <button
                  type="button"
                  onClick={() => setDepositWalletType("dollar")}
                  className={`p-3 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                    depositWalletType === "dollar"
                      ? "bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-[0_0_12px_rgba(29,78,216,0.1)]"
                      : "bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  🇺🇸 Dollar (USD)
                </button>
              </div>
            </div>

            <div className="flex flex-col space-y-1.5 font-sans">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">Value Amount</label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-slate-400 font-bold font-mono">
                  {depositWalletType === "naira" ? "₦" : "$"}
                </span>
                <input
                  type="number"
                  value={depositAmtVal}
                  onChange={(e) => setDepositAmtVal(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 pl-8 text-xs text-white outline-none focus:border-teal-500 font-mono font-bold"
                />
              </div>
            </div>

            {completedMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs p-3 rounded-lg flex items-center gap-2 leading-relaxed">
                <span>{completedMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing || !depositAmtVal}
              className="w-full bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-black py-2.5 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] shadow-[0_0_15px_rgba(20,184,166,0.22)] text-xs uppercase cursor-pointer animate-pulse-slow"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> executing...
                </>
              ) : (
                <>
                  Confirm Wire Transfer
                </>
              )}
            </button>
          </form>

          <div className="mt-5 p-3.5 bg-slate-950 border border-slate-850 rounded-xl flex items-start gap-2.5">
            <Info className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-450 leading-normal">
              Simulates incoming transfers via standard RTGS, NIBSS, or SWIFT protocols. Updates transaction ledger codes for audit tracking immediately.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
