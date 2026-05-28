import React, { useRef, useEffect } from "react";
import {
  Bot,
  Send,
  Mic,
  Paperclip,
  Sparkles,
  ArrowUpDown,
  Plus,
  RefreshCw,
  Info,
  DollarSign
} from "lucide-react";
import { ChatMessage, NairaWallet, DollarWallet } from "../types";

interface DashboardChatProps {
  messages: ChatMessage[];
  inputValue: string;
  setInputValue: (val: string) => void;
  isTyping: boolean;
  currentStepProgress: any;
  handleSendMessage: (txt: string) => void;
  triggerAudioNoteSimulation: () => void;
  isSimulatingAudio: boolean;
  nairaWallet: NairaWallet;
  dollarWallet: DollarWallet;
  rates: any;
  setShowDepositModal: (val: boolean) => void;
  setDepositWallet: (val: any) => void;
  setShowKYCModal: (val: boolean) => void;
}

export default function DashboardChat({
  messages,
  inputValue,
  setInputValue,
  isTyping,
  currentStepProgress,
  handleSendMessage,
  triggerAudioNoteSimulation,
  isSimulatingAudio,
  nairaWallet,
  dollarWallet,
  rates,
  setShowDepositModal,
  setDepositWallet,
  setShowKYCModal
}: DashboardChatProps) {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, currentStepProgress]);

  const recommendedPrompts = [
    "Fund Naira Wallet NGN 50,000",
    "Show dollar and naira balances",
    "Buy NGN 2000 airtime for +2348123456789",
    "Hologram crypto rate check",
    "Create Virtual Card with $200"
  ];

  // Manual Parsing helper for markdown bold inside message text
  const formatText = (text: string) => {
    return text.split("\n").map((line, idx) => {
      let cleanLine = line;
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(
          <strong key={match.index} className="font-extrabold text-[#02c39a] drop-shadow-[0_0_8px_rgba(2,195,154,0.15)]">
            {match[1]}
          </strong>
        );
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const isBullet = cleanLine.trim().startsWith("•");
      return (
        <p key={idx} className={`text-[13px] leading-relaxed mb-1 font-sans ${isBullet ? "pl-3 text-slate-200" : "text-slate-300"}`}>
          {parts.length > 0 ? parts : cleanLine}
        </p>
      );
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-[#040812] relative h-full overflow-hidden font-sans cyber-grid">
      
      {/* 3D background visual mesh spheres */}
      <div className="absolute right-1/4 top-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute left-10 bottom-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* HOLOGRAPHIC SYSTEM HEADER */}
      <header className="bg-[#070b16]/95 border-b border-teal-500/10 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/15 flex items-center justify-center text-[#02c39a] border border-teal-500/20 shadow-[0_0_15px_rgba(2,195,154,0.1)]">
            <Bot className="w-5 h-5 animate-bounce-slow" />
          </div>
          <div>
            <h2 className="font-extrabold text-[#f3f4f6] text-sm tracking-wide font-mono uppercase flex items-center gap-1.5">
              Wavie Cognitive AI Core
              <span className="text-[9px] bg-[#02c39a]/10 text-[#02c39a] border border-[#02c39a]/30 px-1 py-0.5 rounded uppercase font-normal tracking-widest leading-none">
                3D-Engine
              </span>
            </h2>
            <p className="text-[10px] text-slate-400 mt-0.5 font-sans">Natural Language Voice & Secure API Core Processor</p>
          </div>
        </div>

        {/* Dynamic micro exchange indicator */}
        <div className="flex items-center gap-3 select-none">
          <div className="font-mono text-[10px] bg-slate-900/40 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-2">
            <span className="text-slate-500">USDT / NGN:</span>
            <span className="text-emerald-400 font-bold">₦{rates.crypto.USDT.buy.toLocaleString()}</span>
          </div>
          <div className="h-2 w-2 rounded-full bg-emerald-400 border border-emerald-500 animate-pulse" title="System normal. API pipeline ready"></div>
        </div>
      </header>

      {/* 3D HOLOGRAPHIC HUD FLOATING DECKS */}
      <section className="px-6 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10 select-none shrink-0">
        
        {/* NGN 3D vault cell */}
        <div 
          onClick={() => {
            setDepositWallet("naira");
            setShowDepositModal(true);
          }}
          className="group relative cursor-pointer overflow-hidden rounded-[22px] bg-gradient-to-tr from-[#051f18] via-[#072a21] to-[#0d3f32] p-4.5 border border-emerald-500/20 hover:border-emerald-500/40 shadow-lg hover:shadow-[0_0_20px_rgba(4,120,87,0.2)] transition-all duration-300 card-3d-tilt"
        >
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-emerald-400/5 rounded-full blur-xl group-hover:scale-150 transition-all duration-500"></div>
          <div className="flex justify-between items-start">
            <span className="text-[9px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/25 font-mono">
              🇳🇬 Naira Vault
            </span>
            <span className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 p-1 rounded-lg border border-emerald-500/10">
              <Plus className="w-3.5 h-3.5" />
            </span>
          </div>
          <h3 className="text-2xl font-black font-mono text-white mt-2 leading-none">
            ₦{nairaWallet.balance.toLocaleString()}
            <span className="text-[15px] text-emerald-400 font-normal">.00</span>
          </h3>
          <div className="mt-3 flex justify-between items-center text-[9px] text-[#02c39a] font-mono leading-none">
            <span>No: {nairaWallet.accountNumber}</span>
            <span className="opacity-75 uppercase">TAP TO ADD FUND</span>
          </div>
        </div>

        {/* USD 3D vault cell */}
        <div 
          onClick={() => {
            setDepositWallet("dollar");
            setShowDepositModal(true);
          }}
          className="group relative cursor-pointer overflow-hidden rounded-[22px] bg-gradient-to-tr from-[#08182d] via-[#0b2444] to-[#123055] p-4.5 border border-blue-500/20 hover:border-blue-500/40 shadow-lg hover:shadow-[0_0_20px_rgba(29,78,216,0.2)] transition-all duration-300 card-3d-tilt"
        >
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-400/5 rounded-full blur-xl group-hover:scale-150 transition-all duration-500"></div>
          <div className="flex justify-between items-start">
            <span className="text-[9px] font-black uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/25 font-mono">
              🇺🇸 Dollar Vault
            </span>
            <span className="bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 p-1 rounded-lg border border-blue-500/10">
              <Plus className="w-3.5 h-3.5" />
            </span>
          </div>
          <h3 className="text-2xl font-black font-mono text-white mt-2 leading-none">
            ${dollarWallet.balance.toLocaleString()}
            <span className="text-[15px] text-blue-300 font-normal">.00</span>
          </h3>
          <div className="mt-3 flex justify-between items-center text-[9px] text-blue-300 font-mono leading-none">
            <span>Routing: {dollarWallet.routingNumber}</span>
            <span className="opacity-75 uppercase">TAP TO WIRE FUND</span>
          </div>
        </div>

      </section>

      {/* CHAT LOGS */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4.5 scrollbar-none relative z-10 flex flex-col justify-between">
        <div className="space-y-4">
          {messages.map((m) => {
            const isBot = m.sender === "bot";
            return (
              <div 
                key={m.id} 
                className={`flex ${isBot ? "justify-start" : "justify-end"} items-start gap-2.5 animate-slideUp`}
              >
                {isBot && (
                  <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-[#02c39a] border border-teal-500/20 font-mono mt-1 font-bold shrink-0">
                    AI
                  </div>
                )}
                
                <div 
                  className={`max-w-[82%] rounded-[20px] px-4.5 py-3 relative ${
                    isBot 
                      ? "bg-[#0c1324]/90 text-slate-200 border border-slate-800/80 shadow-md"
                      : "bg-gradient-to-tr from-teal-500/20 to-indigo-500/15 text-slate-100 border border-teal-500/20 shadow-md"
                  }`}
                >
                  <div className="relative z-10">
                    {formatText(m.text)}
                  </div>

                  <div className="mt-1 flex items-center justify-end gap-1 select-none">
                    <span className="text-[8.5px] text-slate-500 font-mono leading-none">{m.timestamp}</span>
                    {!isBot && (
                      <span className="text-teal-400">
                        {m.status === "read" ? "✓✓" : m.status === "delivered" ? "✓✓" : "✓"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* ACTIVE STEP TRANSIT PROMPT */}
          {currentStepProgress && (
            <div className="bg-[#0b152d] border border-blue-500/20 p-4.5 rounded-2xl max-w-lg mx-auto animate-pulse-slow">
              <div className="flex items-center gap-2 mb-2 text-indigo-400">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span className="text-[10px] font-bold font-mono uppercase tracking-widest">{currentStepProgress.message}</span>
              </div>
              <div className="space-y-1.5 font-mono text-[10px] text-slate-300">
                {currentStepProgress.steps.map((st: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-950/45 p-2 rounded border border-slate-900">
                    <span>{st.text}</span>
                    <span className={st.done ? "text-emerald-400 font-bold" : "text-blue-400 animate-pulse"}>
                      {st.done ? "✓ SECURE" : "PENDING..."}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isTyping && (
            <div className="flex items-center gap-1.5 pl-10 text-slate-500 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#02c39a] animate-bounce" style={{ animationDelay: "0ms" }}></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#02c39a] animate-bounce" style={{ animationDelay: "150ms" }}></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#02c39a] animate-bounce" style={{ animationDelay: "300ms" }}></span>
              <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-[#02c39a]/70 ml-1">AI core executing...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* QUICK SUGGESTIONS CARDS */}
      <div className="px-6 py-2 shrink-0 select-none overflow-x-auto scrollbar-none relative z-10 flex gap-2">
        {recommendedPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="bg-slate-900/40 hover:bg-slate-800/50 border border-slate-800 hover:border-teal-500/30 text-slate-300 text-[10.5px] font-bold px-3 py-1.5 rounded-full transition-all shrink-0 font-mono hover:scale-105"
          >
            🕹️ {p}
          </button>
        ))}
      </div>

      {/* FOOTER MESSAGE INPUT SYSTEM */}
      <footer className="p-4 bg-[#060b14]/95 border-t border-slate-800/80 relative z-10 backdrop-blur-md shrink-0 flex items-center gap-2.5">
        
        {/* Attachment document upload click */}
        <button
          onClick={() => setShowKYCModal(true)}
          className="w-11 h-11 bg-slate-900 hover:bg-[#0c1628] rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all hover:scale-105 shadow-inner shrink-0 cursor-pointer"
          title="Direct KYC papers attachment upload"
        >
          <Paperclip className="w-4.5 h-4.5" />
        </button>

        {/* Input area */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!inputValue.trim()) return;
            handleSendMessage(inputValue);
          }}
          className="flex-grow flex gap-2 items-center"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Instruct the AI: (e.g. airtime buy, issue prestige card, trade NGN to crypto)"
            className="flex-grow bg-slate-900 border border-slate-800 focus:border-teal-500/40 focus:ring-1 focus:ring-teal-500/20 outline-none rounded-full px-5 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 shadow-inner"
          />

          {/* Voice note simulator mic click */}
          <button
            type="button"
            onClick={triggerAudioNoteSimulation}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 border cursor-pointer ${
              isSimulatingAudio
                ? "bg-rose-500 text-white animate-ping border-transparent"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:scale-105"
            }`}
            title="Simulate secure banking voice instructions transcribe"
          >
            <Mic className="w-4.5 h-4.5" />
          </button>

          {/* Core send dispatch */}
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="w-11 h-11 rounded-full bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 disabled:text-slate-600 outline-none text-slate-950 flex items-center justify-center shadow-lg transition-all hover:scale-105 hover:shadow-[0_0_15px_rgba(20,184,166,0.3)] shrink-0 cursor-pointer"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </footer>
    </div>
  );
}
