import React, { useState } from "react";
import { Coins, ArrowRightLeft, TrendingUp, Sparkles, CheckCircle, AlertOctagon } from "lucide-react";
import { CryptoWallet } from "../types";

interface CryptoBrokerProps {
  cryptoWallet: CryptoWallet;
  rates: any;
  nairaBalance: number;
  onTradeCrypto: (type: "buy" | "sell", coin: "BTC" | "USDT" | "ETH", amount: number, nairaCost: number) => void;
}

export default function CryptoBroker({
  cryptoWallet,
  rates,
  nairaBalance,
  onTradeCrypto
}: CryptoBrokerProps) {
  const [selectedCoin, setSelectedCoin] = useState<"USDT" | "BTC" | "ETH">("USDT");
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy");
  const [amountVal, setAmountVal] = useState("100");
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const getCoinMeta = (coin: string) => {
    switch (coin) {
      case "BTC": return { name: "Bitcoin", icon: "₿", color: "text-orange-500 bg-orange-500/10 border-orange-500/20" };
      case "ETH": return { name: "Ethereum", icon: "Ξ", color: "text-[#627eea] bg-[#627eea]/10 border-[#627eea]/20" };
      default: return { name: "Tether USDT", icon: "₮", color: "text-[#26a17b] bg-[#26a17b]/10 border-[#26a17b]/20" };
    }
  };

  const selectedRate = rates.crypto[selectedCoin];
  const unitPrice = tradeType === "buy" ? selectedRate.buy : selectedRate.sell;
  const computedNaira = Number(amountVal) * unitPrice;

  const handleTradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const amt = Number(amountVal);

    if (isNaN(amt) || amt <= 0) {
      setMessage("❌ Enter a valid quantity");
      return;
    }

    if (tradeType === "buy") {
      if (nairaBalance < computedNaira) {
        setMessage(`❌ Insufficient Naira to allocate ₦${computedNaira.toLocaleString()}`);
        return;
      }
    } else {
      const balance = cryptoWallet[selectedCoin];
      if (balance < amt) {
        setMessage(`❌ Insufficient crypto asset balance. You only have ${balance} ${selectedCoin}`);
        return;
      }
    }

    setIsProcessing(true);
    setTimeout(() => {
      onTradeCrypto(tradeType, selectedCoin, amt, computedNaira);
      setIsProcessing(false);
      setMessage(`🎉 Successfully ${tradeType === "buy" ? "bought" : "sold"} ${amt} ${selectedCoin} at parallel rates!`);
      setAmountVal("");
    }, 1500);
  };

  return (
    <div className="flex-1 bg-[#040812] p-6 overflow-y-auto scrollbar-none cyber-grid select-none relative font-sans">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none animate-pulse"></div>

      {/* SYSTEM HEADER */}
      <div className="mb-7 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <span className="bg-orange-500/15 p-1.5 rounded-lg text-orange-400 border border-orange-500/20 shadow-[0_0_12px_rgba(245,158,11,0.15)]">
            <Coins className="w-5 h-5 animate-spin-slow" />
          </span>
          <h2 className="text-base font-extrabold text-white uppercase tracking-wider font-mono">Quidax Partner Broker Brokerage Node</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">Converts fiat instantly on active parallel rates using Quidax developer sandboxes</p>
      </div>

      {/* PERSPECTIVE CRYPTO BALANCE CARDS BAR */}
      <section className="grid grid-cols-3 gap-4 mb-7">
        {["USDT", "BTC", "ETH"].map((coin) => {
          const meta = getCoinMeta(coin);
          const balance = cryptoWallet[coin as keyof CryptoWallet];
          const unitRate = rates.crypto[coin as keyof CryptoWallet];
          return (
            <div
              key={coin}
              onClick={() => setSelectedCoin(coin as any)}
              className={`p-4.5 rounded-2xl bg-[#070b15]/75 border cursor-pointer select-none relative overflow-hidden transition-all duration-300 hover:scale-[1.03] ${
                selectedCoin === coin 
                  ? "border-[#02c39a] shadow-[0_0_15px_rgba(2,195,154,0.18)] translate-y-[-2px] bg-[#091524]/60" 
                  : "border-slate-850 hover:bg-slate-900/40 text-slate-400"
              }`}
            >
              <div className="flex justify-between items-start">
                <span className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-base leading-none ` + meta.color}>
                  {meta.icon}
                </span>
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest">{coin} Node</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-3 font-sans leading-none">{meta.name} Balance</p>
              <h4 className="text-lg font-black font-mono text-white mt-1 leading-none">
                {coin === "USDT" ? "$" : ""}{balance.toLocaleString(undefined, { maximumFractionDigits: 4 })}
              </h4>
              <div className="mt-2 text-[9px] text-[#02c39a] font-mono leading-none border-t border-slate-800/60 pt-2 flex justify-between">
                <span>Rate NGN:</span>
                <span className="font-bold text-emerald-400">₦{unitRate.buy.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* PARALLEL SWAP FORM CONTROL */}
        <div className="lg:col-span-7 bg-[#070b15]/75 border border-slate-800/80 rounded-2xl p-5.5 relative z-10 font-sans glass-premium">
          <h3 className="text-xs font-extrabold text-[#02c39a] font-mono uppercase tracking-wider mb-4 flex items-center gap-1.5 border-b border-slate-800/60 pb-3">
            <ArrowRightLeft className="w-4 h-4 text-[#02c39a]" /> Fast Swap Trade Core
          </h3>

          <form onSubmit={handleTradeSubmit} className="space-y-4 text-slate-200">
            {/* Buy / Sell selects */}
            <div>
              <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono block mb-2">Trade Intention</label>
              <div className="grid grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setTradeType("buy")}
                  className={`p-3 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                    tradeType === "buy"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)]"
                      : "bg-slate-900 border-slate-850 text-slate-400"
                  }`}
                >
                  🟢 Buy Asset (NGN ➔ {selectedCoin})
                </button>
                <button
                  type="button"
                  onClick={() => setTradeType("sell")}
                  className={`p-3 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                    tradeType === "sell"
                      ? "bg-rose-500/10 border-rose-500/30 text-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.1)]"
                      : "bg-slate-900 border-slate-850 text-slate-400"
                  }`}
                >
                  🔴 Sell Asset ({selectedCoin} ➔ NGN)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Asset quantity input */}
              <div className="flex flex-col space-y-1.5 font-sans">
                <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono">Quantity ({selectedCoin})</label>
                <div className="relative">
                  <input
                    type="number"
                    value={amountVal}
                    onChange={(e) => setAmountVal(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 pl-3 text-xs text-white outline-none focus:border-teal-500 font-mono font-bold"
                  />
                  <span className="absolute right-3 top-2.5 text-slate-500 font-bold font-mono text-[10px]">{selectedCoin}</span>
                </div>
              </div>

              {/* Readonly pricing in NGN */}
              <div className="flex flex-col space-y-1.5 font-sans">
                <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide font-mono">Total Valuation (NGN)</label>
                <div className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-[#00f5d4] font-mono font-black border-dashed">
                  ₦{computedNaira.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-[10.5px] text-slate-400 font-mono select-none flex justify-between">
              <span>Current unit conversion:</span>
              <span className="text-[#02c39a] font-bold">1 {selectedCoin} = ₦{unitPrice.toLocaleString()} parallel market</span>
            </div>

            {message && (
              <div className={`p-3 rounded-lg text-xs leading-normal font-sans border flex items-center gap-2 ` + (message.includes("Successfully") ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" : "bg-rose-500/10 border-rose-500/20 text-rose-300")}>
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing || !amountVal}
              className="w-full bg-[#02c39a] hover:bg-teal-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-black py-3 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] shadow-[0_0_15px_rgba(2,195,154,0.25)] text-xs uppercase cursor-pointer"
            >
              🚀 Swap & Settlement Order
            </button>
          </form>
        </div>

        {/* FLICKERING RATES OVERVIEW DECK */}
        <div className="lg:col-span-5 bg-[#070b15]/75 border border-slate-800/80 rounded-2xl p-5.5 relative z-10 font-sans flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 font-mono flex justify-between">
              <span>Parallel Bid & Ask</span>
              <span className="text-[9px] bg-red-500/15 border border-red-500/20 text-red-400 px-1 py-0.5 rounded animate-pulse uppercase leading-none">Live flutes</span>
            </h3>

            <div className="space-y-3 font-mono text-xs">
              {["USDT", "BTC", "ETH"].map((coin) => {
                const subRate = rates.crypto[coin];
                return (
                  <div key={coin} className="p-3 bg-slate-900 border border-slate-850 rounded-xl">
                    <div className="flex justify-between font-bold text-slate-200 mb-1 leading-none">
                      <span>{coin} Pool Node</span>
                      <span className="text-[#02c39a]">₦{subRate.buy.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                      <span>Ref Parallel Sell:</span>
                      <span className="font-semibold text-slate-400">₦{subRate.sell.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 p-3.5 bg-slate-950/80 rounded-xl border border-slate-850 flex items-start gap-2.5">
            <AlertOctagon className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-400 leading-normal font-sans">
              Crypto-fiat rates update periodically to reflect Lagos parallel exchanges. Settled assets reflect instant wallet expansion in core systems.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
