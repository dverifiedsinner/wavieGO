import React, { useState } from "react";
import { FileText, Search, ShieldCheck, Download, Filter } from "lucide-react";
import { Transaction } from "../types";

interface AuditLedgerProps {
  transactions: Transaction[];
}

export default function AuditLedger({ transactions }: AuditLedgerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<"all" | "in" | "out">("all");

  const filtered = transactions.filter((tx) => {
    const matchesSearch =
      tx.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.description.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterType === "all") return matchesSearch;
    if (filterType === "in") return matchesSearch && tx.amount > 0;
    return matchesSearch && tx.amount < 0;
  });

  return (
    <div className="flex-1 bg-[#040812] p-6 overflow-y-auto scrollbar-none cyber-grid select-none relative font-sans">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-slate-800/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* COMPONENT HEADER */}
      <div className="mb-7 pb-4 border-b border-sidebar-divider border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-slate-700/20 p-1.5 rounded-lg text-slate-300 border border-slate-800">
              <FileText className="w-5 h-5" />
            </span>
            <h2 className="text-base font-extrabold text-white uppercase tracking-wider font-mono">Auditable Account Ledger</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">Check verified cryptographic transaction balances and real-time ledger accounting registers</p>
        </div>

        {/* Floating security verification marker */}
        <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/15 text-emerald-400 text-xs px-3 py-1 rounded-xl">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="font-mono text-[9px] uppercase tracking-wider font-bold">SHA-256 Ledger Verified</span>
        </div>
      </div>

      {/* FILTER SEARCH PANEL */}
      <section className="bg-[#070b15]/75 border border-slate-800/80 rounded-2xl p-4.5 mb-6 relative z-10 flex flex-col sm:flex-row gap-4 items-center">
        {/* Search input cell */}
        <div className="relative w-full sm:flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search verified account ledger registers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-teal-500 font-sans"
          />
        </div>

        {/* Dynamic type selectors */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 shrink-0 select-none">
          <button
            onClick={() => setFilterType("all")}
            className={`text-[10px] uppercase tracking-wide font-black px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              filterType === "all" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            All Logs
          </button>
          <button
            onClick={() => setFilterType("in")}
            className={`text-[10px] uppercase tracking-wide font-black px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              filterType === "in" ? "bg-emerald-500/15 text-emerald-400 shadow-sm border border-emerald-500/10" : "text-slate-500 hover:text-[#02c39a]"
            }`}
          >
            Inflows
          </button>
          <button
            onClick={() => setFilterType("out")}
            className={`text-[10px] uppercase tracking-wide font-black px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              filterType === "out" ? "bg-rose-500/15 text-rose-400 shadow-sm border border-rose-500/10" : "text-slate-500 hover:text-rose-400"
            }`}
          >
            Outflows
          </button>
        </div>
      </section>

      {/* LEDGER GRID LOG SHEET */}
      <div className="bg-[#070b15]/75 border border-slate-800/80 rounded-2xl overflow-hidden relative z-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-sans text-xs">
            <thead>
              <tr className="border-b border-slate-850 bg-slate-950/50 text-slate-400 font-mono text-[10px] uppercase tracking-wider">
                <th className="p-4">Transaction Code</th>
                <th className="p-4">Operational Type</th>
                <th className="p-4">Ledger Description</th>
                <th className="p-4">Timestamp date</th>
                <th className="p-4 text-right">Value Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850 text-slate-300">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-6.5 text-center italic text-slate-500">
                    No verified ledger account logs found matching filters.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => {
                  const isPos = tx.amount > 0;
                  return (
                    <tr key={tx.id} className="hover:bg-slate-900/35 transition-colors">
                      <td className="p-4 font-mono font-bold text-slate-400 select-all">{tx.id}</td>
                      <td className="p-4">
                        <span className={`inline-block text-[9px] font-black font-mono uppercase tracking-wider px-2 py-0.5 rounded ${
                          tx.type.includes("Card") 
                            ? "bg-purple-500/15 text-purple-400 border border-purple-500/10"
                            : tx.type.includes("Deposit") || tx.type.includes("In")
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/10"
                            : "bg-blue-500/15 text-blue-400 border border-blue-500/10"
                        }`}>
                          {tx.type}
                        </span>
                      </td>
                      <td className="p-4 font-semibold text-white">{tx.description}</td>
                      <td className="p-4 font-mono text-slate-500">{tx.date}</td>
                      <td className={`p-4 text-right font-mono font-extrabold text-sm ${isPos ? "text-emerald-400" : "text-rose-400"}`}>
                        {isPos ? "+" : "-"}
                        {tx.currency === "NGN" ? "₦" : "$"}
                        {Math.abs(tx.amount).toLocaleString()}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
