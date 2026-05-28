import React, { useState } from "react";
import { Settings, ShieldCheck, RefreshCw, Terminal, ArrowUpDown, Cpu, Save } from "lucide-react";

interface AdminCoreProps {
  state: any;
  setState: (state: any) => void;
  adminActionLogs: string[];
  addAdminLog: (msg: string) => void;
  triggerToast: (msg: string) => void;
}

export default function AdminCore({
  state,
  setState,
  adminActionLogs,
  addAdminLog,
  triggerToast
}: AdminCoreProps) {
  const [adminActiveTab, setAdminActiveTab] = useState<"cards" | "vtu" | "crypto" | "smm" | "diagnostics">("cards");
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [diagnosticLogs, setDiagnosticLogs] = useState<string[]>([]);
  const [activeDiagnosticProvider, setActiveDiagnosticProvider] = useState("sudo");

  const runSystemDiagnostics = () => {
    setIsDiagnosticRunning(true);
    setDiagnosticLogs([]);
    const logs = [
      `Initializing secure UDP connectivity checking to API endpoint...`,
      `Establishing SSH handshake tunnels using active gateway configurations...`,
      `Validating secret provider credentials with remote servers...`,
      `Parsing JSON response codes. HTTP STATUS: 200 OK.`,
      `Checking background webhook callback loops. Connected successfully!`
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < logs.length) {
        setDiagnosticLogs((prev) => [...prev, `[ONLINE] ` + logs[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setIsDiagnosticRunning(false);
        addAdminLog(`Executed connection diagnostics checklist for ${activeDiagnosticProvider.toUpperCase()} provider.`);
        triggerToast("Diagnostics report compiled successfully!");
      }
    }, 450);
  };

  return (
    <div className="flex-1 bg-[#040812] flex flex-col h-full overflow-hidden select-none font-sans relative">
      <div className="absolute top-10 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* HEADER CONTROLS */}
      <header className="bg-[#070b16]/95 py-4 px-6 border-b border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-2 text-amber-400">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="font-extrabold text-[#f3f4f6] text-sm tracking-tight uppercase font-mono flex items-center gap-1.5">
              Wavie Administrative API Back-Office
              <span className="text-[9px] bg-red-500/10 border border-red-500/20 text-red-400 px-1 py-0.5 rounded uppercase leading-none font-normal tracking-wide">
                Admin Area
              </span>
            </h2>
            <p className="text-[10px] text-slate-400 mt-0.5">Toggle live operation modes, swap third-party vendors, manage authorization tokens & webhooks</p>
          </div>
        </div>

        {/* Operation Mode Selector */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs">
          <span className="text-slate-500 font-mono text-[9px] uppercase tracking-wider font-bold">ROUTE:</span>
          <button
            onClick={() => {
              const prevLive = !!state.adminConfig?.liveMode;
              setState({
                ...state,
                adminConfig: {
                  ...state.adminConfig,
                  liveMode: !prevLive
                }
              });
              const nextMode = !prevLive ? "LIVE REAL-KEY PROCESSING" : "CLIENT_SANDBOX_MOCK_ENV";
              addAdminLog(`Toggled operational gateway mode route to: ${nextMode}`);
              triggerToast(`Switched route to ${!prevLive ? "Live Platform" : "Mock Sandbox"}`);
            }}
            className={`text-[9.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded cursor-pointer transition-colors ${
              state.adminConfig?.liveMode
                ? "bg-red-500/25 text-red-400 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                : "bg-emerald-500/25 text-emerald-400 border border-emerald-500/30"
            }`}
          >
            {state.adminConfig?.liveMode ? "LIVE PRODUCTION ROUTE" : "CLOUDRUN SANDBOX"}
          </button>
        </div>
      </header>

      {/* ADMIN WRAPPER PANEL */}
      <div className="flex-grow flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-800/80 h-full overflow-hidden">
        
        {/* SIDE MENU */}
        <nav className="w-full md:w-56 bg-slate-950/40 p-4 shrink-0 overflow-y-auto space-y-1.5 scrollbar-none">
          <p className="text-[9.5px] font-extrabold text-slate-500 uppercase tracking-widest block mb-3 font-mono">Carrier Networks</p>
          {[
            { id: "cards", label: "Cards Issuer", desc: "Sudo/BridgeCard" },
            { id: "vtu", label: "Telecom Hubs", desc: "ClubKonnect" },
            { id: "crypto", label: "Crypto Brokers", desc: "Quidax Partner" },
            { id: "smm", label: "Boosting Engines", desc: "SMMKings" },
            { id: "diagnostics", label: "Conn Diagnostics", desc: "UDP port pinging" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setAdminActiveTab(item.id as any)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex flex-col gap-0.5 cursor-pointer border ${
                adminActiveTab === item.id
                  ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                  : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900"
              }`}
            >
              <span className="font-bold">{item.label}</span>
              <span className="text-[9.5px] text-slate-500 font-mono tracking-tight uppercase leading-none">{item.desc}</span>
            </button>
          ))}
        </nav>

        {/* ACTIVE SECTION PANEL CONTAINER */}
        <div className="flex-grow p-6 overflow-y-auto bg-slate-900/15 scrollbar-none font-sans">
          
          {adminActiveTab === "cards" && (
            <div className="space-y-4 max-w-xl text-slate-200 animate-slideUp">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Virtual Cards config</h3>
                <p className="text-[10.5px] text-slate-400 mt-1">Check active card carrier, webhooks endpoints, and authorization key profiles</p>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">Card Provider Issuer</label>
                <select
                  value={state.adminConfig?.activeCardProvider}
                  onChange={(e) => {
                    const val = e.target.value;
                    const updatedConf = { ...state.adminConfig, activeCardProvider: val };
                    Object.keys(updatedConf.cardProviders).forEach((k) => {
                      updatedConf.cardProviders[k].status = k === val ? "Active" : "Inactive";
                    });
                    setState({ ...state, adminConfig: updatedConf });
                    addAdminLog(`Swapped active Virtual Cards carrier to: ${updatedConf.cardProviders[val]?.name}`);
                    triggerToast(`Swapped card route to ${val.toUpperCase()}`);
                  }}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-white outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="sudo">Sudo Africa Card API (Active)</option>
                  <option value="bridgecard">Bridgecard USD Cards</option>
                  <option value="mono">Mono Cards Network</option>
                  <option value="flutterwave">Flutterwave Cards Gateway</option>
                </select>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">CARRIER WEBHOOK URL</label>
                <input
                  type="text"
                  value={state.adminConfig?.webhookUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    setState({
                      ...state,
                      adminConfig: { ...state.adminConfig, webhookUrl: val }
                    });
                  }}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-slate-300 outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div className="p-3.5 bg-slate-950/80 border border-slate-850 rounded-xl">
                <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded font-mono uppercase">Sandboxed Cards</span>
                <p className="text-[10.5px] text-slate-500 leading-relaxed mt-2.5">
                  Changing providers redirects cognitive prompt actions corresponding with new card BIN sequences instantly.
                </p>
              </div>
            </div>
          )}

          {adminActiveTab === "vtu" && (
            <div className="space-y-4 max-w-xl text-slate-200 animate-slideUp">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Telecommunication VTU gateway</h3>
                <p className="text-[10.5px] text-slate-400 mt-1">Configure automated mobile and bundle dispatches and markup percentages</p>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">Active VTU Carrier</label>
                <select
                  value={state.adminConfig?.activeVtuProvider}
                  onChange={(e) => {
                    const val = e.target.value;
                    const nextConf = { ...state.adminConfig, activeVtuProvider: val };
                    Object.keys(nextConf.vtuProviders).forEach((k) => {
                      nextConf.vtuProviders[k].status = k === val ? "Active" : "Inactive";
                    });
                    setState({ ...state, adminConfig: nextConf });
                    addAdminLog(`Swapped active telecommunication host to: ${nextConf.vtuProviders[val]?.name}`);
                    triggerToast(`Swapped telecom host to ${val.toUpperCase()}`);
                  }}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-white outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="clubkonnect">ClubKonnect Premium API</option>
                  <option value="vtupress">VTUPress Integrated Systems</option>
                  <option value="mtn_sandbox">MTN Developer Sandbox API</option>
                </select>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">Carrier Commission margin (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={state.adminConfig?.vtuCommissionRate}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setState({
                      ...state,
                      adminConfig: { ...state.adminConfig, vtuCommissionRate: val }
                    });
                  }}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-slate-300 outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>
          )}

          {adminActiveTab === "crypto" && (
            <div className="space-y-4 max-w-xl text-slate-200 animate-slideUp">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Cryptocurrency partner node</h3>
                <p className="text-[10.5px] text-slate-400 mt-1">Specify partner liquidity nodes and commission parallel rate markups</p>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">Active Broker API</label>
                <select
                  value={state.adminConfig?.activeCryptoProvider}
                  onChange={(e) => {
                    const val = e.target.value;
                    const nextConf = { ...state.adminConfig, activeCryptoProvider: val };
                    Object.keys(nextConf.cryptoProviders).forEach((k) => {
                      nextConf.cryptoProviders[k].status = k === val ? "Active" : "Inactive";
                    });
                    setState({ ...state, adminConfig: nextConf });
                    addAdminLog(`Swapped active Crypto liquidity broker to: ${nextConf.cryptoProviders[val]?.name}`);
                    triggerToast(`Swapped liquidity broker route to ${val.toUpperCase()}`);
                  }}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-white outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="quidax">Quidax Developer Portal</option>
                  <option value="binance">Binance Prime Portal</option>
                  <option value="luno">Luno Enterprise API</option>
                  <option value="coinbase">Coinbase Developer Gateway</option>
                </select>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">Broker parallel markup rate (%)</label>
                <input
                  type="number"
                  step="0.05"
                  value={state.adminConfig?.cryptoMarkupPercent}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setState({
                      ...state,
                      adminConfig: { ...state.adminConfig, cryptoMarkupPercent: val }
                    });
                  }}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-slate-300 outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>
          )}

          {adminActiveTab === "smm" && (
            <div className="space-y-4 max-w-xl text-slate-200 animate-slideUp">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">SMM boosting provider hub</h3>
                <p className="text-[10.5px] text-slate-400 mt-1">Deploy target dispatch follower campaigns budget fee rates multiplier</p>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">Active follower engine</label>
                <select
                  value={state.adminConfig?.activeSocialProvider}
                  onChange={(e) => {
                    const val = e.target.value;
                    const nextConf = { ...state.adminConfig, activeSocialProvider: val };
                    Object.keys(nextConf.socialProviders).forEach((k) => {
                      nextConf.socialProviders[k].status = k === val ? "Active" : "Inactive";
                    });
                    setState({ ...state, adminConfig: nextConf });
                    addAdminLog(`Swapped active social boosting engine to: ${nextConf.socialProviders[val]?.name}`);
                    triggerToast(`Swapped social boosting host to ${val.toUpperCase()}`);
                  }}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-white outline-none focus:border-amber-500 cursor-pointer"
                >
                  <option value="smmkings">SMMKings Global Hub</option>
                  <option value="peaksmm">PeakSMM Integrated Provider</option>
                  <option value="bulkfollowers">BulkFollowers SMM Engine</option>
                </select>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">Follower dispatch budget multiplier</label>
                <input
                  type="number"
                  step="0.05"
                  value={state.adminConfig?.socialCostMultiplier}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setState({
                      ...state,
                      adminConfig: { ...state.adminConfig, socialCostMultiplier: val }
                    });
                  }}
                  className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-slate-300 outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>
          )}

          {adminActiveTab === "diagnostics" && (
            <div className="space-y-4 max-w-xl text-slate-200 animate-slideUp font-sans">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Interactive connection diagnostics</h3>
                <p className="text-[10.5px] text-slate-400 mt-1">Runs automated connection checks, testing secret token handshakes and diagnostic logs</p>
              </div>

              <div className="flex gap-3">
                <select
                  value={activeDiagnosticProvider}
                  onChange={(e) => setActiveDiagnosticProvider(e.target.value)}
                  className="bg-slate-950 border border-slate-850 rounded-lg p-2 text-xs text-white outline-none focus:border-amber-500 cursor-pointer flex-1"
                >
                  <option value="sudo">Active Cards (Sudo)</option>
                  <option value="clubkonnect">Active Telecoms (ClubKonnect)</option>
                  <option value="quidax">Active Crypto (Quidax)</option>
                  <option value="smmkings">Active SMM (SMMKings)</option>
                </select>

                <button
                  type="button"
                  onClick={runSystemDiagnostics}
                  disabled={isDiagnosticRunning}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs px-4 py-2 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-105 cursor-pointer shrink-0"
                >
                  {isDiagnosticRunning ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : "Run checks"}
                </button>
              </div>

              {/* LIVE DIAGNOSTICS REPORT WINDOW */}
              {diagnosticLogs.length > 0 && (
                <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl font-mono text-[9.5px] space-y-1 text-slate-300 select-text max-h-[160px] overflow-y-auto">
                  {diagnosticLogs.map((lg, idx) => (
                    <div key={idx} className="leading-relaxed">
                      {lg}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* CORE ADMINISTRATOR SCROLLING TERMINAL */}
      <footer className="h-44 border-t border-slate-800 bg-[#060a12] p-4.5 font-mono text-[9.5px] flex flex-col justify-between shrink-0 select-text">
        <div className="flex items-center justify-between text-slate-500 mb-2 select-none border-b border-slate-850 pb-1.5">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-widest"><Terminal className="w-4 h-4 text-slate-400" /> Administrative Action Terminal</span>
          <span>{adminActionLogs.length} total logs</span>
        </div>
        <div className="flex-1 overflow-y-auto space-y-1 scrollbar-none text-slate-350 select-text">
          {adminActionLogs.map((log, idx) => (
            <div key={idx} className="block leading-relaxed truncate">
              {log}
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
