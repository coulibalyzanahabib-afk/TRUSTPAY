/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ShieldCheck, AlertTriangle, CheckCircle, Wallet, Scale, 
  ChevronRight, ArrowRight, Gavel, User, ShieldAlert, CheckSquare 
} from "lucide-react";
import { Transaction, TransactionStatus } from "../types";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

// Custom beautiful tooltip for the financial volume chart
interface TooltipPayloadEntry {
  color: string;
  name: string;
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#111113] border border-zinc-800 p-3.5 rounded-2xl shadow-2xl space-y-2 font-sans">
        <p className="text-xs font-bold text-zinc-400">{label}</p>
        <div className="space-y-1.5">
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-3 justify-between">
              <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.name} :
              </span>
              <span className="text-xs font-mono font-bold text-white">
                {entry.value.toLocaleString("fr-FR")} FCFA
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

interface AdminDashboardProps {
  transactions: Transaction[];
  onSelectTransaction: (tx: Transaction) => void;
  onResolveDispute: (txId: string, decision: "refund_buyer" | "payout_seller", resolutionNote: string) => void;
}

export default function AdminDashboard({
  transactions,
  onSelectTransaction,
  onResolveDispute,
}: AdminDashboardProps) {
  const [selectedDisputeId, setSelectedDisputeId] = useState<string | null>(
    transactions.find(tx => tx.status === TransactionStatus.DISPUTED)?.id || null
  );
  const [arbitrationNote, setArbitrationNote] = useState("");
  const [isResolving, setIsResolving] = useState(false);

  const activeDisputes = transactions.filter(tx => tx.status === TransactionStatus.DISPUTED);
  const selectedDispute = transactions.find(tx => tx.id === selectedDisputeId);

  // Platform Metrics
  const totalFundsInEscrow = transactions
    .filter(tx => [
      TransactionStatus.PAID, 
      TransactionStatus.SHIPPED, 
      TransactionStatus.DELIVERED, 
      TransactionStatus.DISPUTED
    ].includes(tx.status))
    .reduce((acc, curr) => acc + curr.amount, 0);

  const resolvedCount = transactions.filter(tx => [
    TransactionStatus.RESOLVED_REFUNDED, 
    TransactionStatus.RESOLVED_RELEASED,
    TransactionStatus.COMPLETED
  ].includes(tx.status)).length;

  // Generate chart data based on transactions
  const chartData = React.useMemo(() => {
    // We want 5 weekly periods in the past month
    const periods = [
      { name: "S1 (05-11 Juin)", start: "2026-06-05", end: "2026-06-11", pendingVolume: 0, completedVolume: 0 },
      { name: "S2 (12-18 Juin)", start: "2026-06-12", end: "2026-06-18", pendingVolume: 0, completedVolume: 0 },
      { name: "S3 (19-25 Juin)", start: "2026-06-19", end: "2026-06-25", pendingVolume: 0, completedVolume: 0 },
      { name: "S4 (26 Juin-02 Juil)", start: "2026-06-26", end: "2026-07-02", pendingVolume: 0, completedVolume: 0 },
      { name: "S5 (03-05 Juillet)", start: "2026-07-03", end: "2026-07-05", pendingVolume: 0, completedVolume: 0 },
    ];

    // Baseline historical transactions to make the chart look realistic on initial load
    periods[0].completedVolume = 650000;
    periods[0].pendingVolume = 120000;

    periods[1].completedVolume = 850000;
    periods[1].pendingVolume = 240000;

    transactions.forEach(tx => {
      const createdDate = tx.createdAt.substring(0, 10);
      const isCompleted = [
        TransactionStatus.COMPLETED,
        TransactionStatus.RESOLVED_RELEASED,
        TransactionStatus.RESOLVED_REFUNDED
      ].includes(tx.status);

      // Find which period it belongs to
      const period = periods.find(p => createdDate >= p.start && createdDate <= p.end);
      if (period) {
        if (isCompleted) {
          period.completedVolume += tx.amount;
        } else {
          period.pendingVolume += tx.amount;
        }
      } else {
        // Fallback to S5 if it's outside or newer
        if (isCompleted) {
          periods[4].completedVolume += tx.amount;
        } else {
          periods[4].pendingVolume += tx.amount;
        }
      }
    });

    return periods;
  }, [transactions]);

  const handleArbitrate = (decision: "refund_buyer" | "payout_seller") => {
    if (!selectedDisputeId) return;
    setIsResolving(true);

    setTimeout(() => {
      onResolveDispute(selectedDisputeId, decision, arbitrationNote || "Décision prise après examen des éléments contradictoires et confirmation de livraison/non-conformité.");
      setArbitrationNote("");
      setIsResolving(false);
      
      // Select another dispute if available
      const remainingDisputes = transactions.filter(tx => tx.status === TransactionStatus.DISPUTED && tx.id !== selectedDisputeId);
      setSelectedDisputeId(remainingDisputes.length > 0 ? remainingDisputes[0].id : null);
    }, 1000);
  };

  const formatAmount = (num: number) => {
    return num.toLocaleString("fr-FR") + " FCFA";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12 space-y-8 text-zinc-100">
      
      {/* Admin Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Console de Supervision & Arbitrage TrustPay 🇨🇮
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
          Espace réservé aux administrateurs de la plateforme pour statuer sur les litiges des transactions au Djassa et superviser la solvabilité globale.
        </p>
      </div>

      {/* Meta Alert */}
      <div className="p-3.5 bg-red-500/10 rounded-2xl border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
        <ShieldAlert className="h-4 w-4 shrink-0 animate-pulse text-red-500" />
        <span>Rôle d'arbitre activé : <strong>admin@trustpay.ci</strong> • Vos décisions de remboursement ou versement Mobile Money font foi juridique sur la plateforme.</span>
      </div>

      {/* Platform Supervision KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        
        {/* KPI 1: Active Escrows secured */}
        <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Total en Séquestre Mobile Money</span>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-white">{formatAmount(totalFundsInEscrow)}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Wallet className="h-5 w-5 text-amber-500" />
            </div>
          </div>
          <p className="text-[11px] text-zinc-400">
            Fonds totaux actuellement garantis sur le compte d'escrow global de TrustPay.
          </p>
        </div>

        {/* KPI 2: Open Claims */}
        <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Litiges Actifs</span>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-red-500">{activeDisputes.length}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <p className="text-[11px] text-zinc-400">
            Dossiers de réclamation d'achat en attente d'arbitrage par la team TrustPay.
          </p>
        </div>

        {/* KPI 3: Resolved Transactions */}
        <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Contrats Clôturés</span>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-emerald-400">{resolvedCount}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <CheckCircle className="h-5 w-5" />
            </div>
          </div>
          <p className="text-[11px] text-zinc-400">
            Transactions menées à terme ou arbitrées avec succès en Côte d'Ivoire.
          </p>
        </div>

      </div>
 
      {/* Platform Volume Chart */}
      <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-zinc-800/60 pb-4">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white leading-snug">Volume de Transactions (Mois Écoulé)</h3>
            <p className="text-xs text-zinc-400">Analyse comparée des volumes financiers séquestrés en cours vs finalisés en Côte d'Ivoire</p>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-semibold bg-black/30 px-3 py-1.5 rounded-xl border border-zinc-800">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-zinc-400">En cours (Séquestre)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-zinc-400">Terminés (Débloqués)</span>
            </div>
          </div>
        </div>

        <div className="h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.3} vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#52525b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false} 
                dy={10}
              />
              <YAxis 
                stroke="#52525b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(value) => `${(value / 1000).toLocaleString("fr-FR")}k`}
                dx={-5}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="pendingVolume" 
                name="Volume En cours" 
                stroke="#f59e0b" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorPending)" 
              />
              <Area 
                type="monotone" 
                dataKey="completedVolume" 
                name="Volume Terminé" 
                stroke="#10b981" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorCompleted)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Main Dispute Resolution Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left List of disputes */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-bold text-xs text-zinc-500 uppercase tracking-widest">
            Litiges à traiter ({activeDisputes.length})
          </h3>
          
          {activeDisputes.length === 0 ? (
            <div className="p-6 bg-[#161618] border border-zinc-800 rounded-2xl text-center text-xs text-zinc-500">
              ✓ Aucun litige en cours sur la plateforme.
            </div>
          ) : (
            <div className="space-y-3">
              {activeDisputes.map(tx => (
                <div
                  key={tx.id}
                  onClick={() => setSelectedDisputeId(tx.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer text-left space-y-2 ${
                    selectedDisputeId === tx.id
                      ? "border-amber-500 bg-amber-500/5 shadow-sm"
                      : "border-zinc-800 bg-[#161618] hover:bg-zinc-800/80"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] font-bold text-zinc-500">{tx.id}</span>
                    <span className="font-mono text-xs font-bold text-white">{formatAmount(tx.amount)}</span>
                  </div>
                  <h4 className="font-bold text-xs text-zinc-200 line-clamp-1">{tx.title}</h4>
                  <p className="text-[10px] text-red-400 font-semibold">{tx.disputeReason}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Active Dispute details & Gavel options */}
        <div className="lg:col-span-2">
          {selectedDispute ? (
            <div className="rounded-3xl border border-zinc-800 bg-[#161618] p-6 shadow-xl space-y-6">
              <div className="border-b border-zinc-800/80 pb-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Instruction en cours</span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selectedDispute.title}</h3>
                <p className="text-xs text-zinc-400">Montant contesté : <strong className="font-mono font-bold text-red-400">{formatAmount(selectedDispute.amount)}</strong></p>
              </div>

              {/* Dispute Reasons and Proofs Box */}
              <div className="rounded-2xl border border-zinc-800 bg-black/30 p-4 space-y-3">
                <div className="flex justify-between text-xs text-zinc-300">
                  <span className="font-semibold text-zinc-400 flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Acheteur (Plaignant) :</span>
                  <span className="text-white">{selectedDispute.buyerEmail}</span>
                </div>
                <div className="flex justify-between text-xs text-zinc-300 border-t border-zinc-800/80 pt-2">
                  <span className="font-semibold text-zinc-400 flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> Vendeur (Défendeur) :</span>
                  <span className="text-white">{selectedDispute.sellerEmail}</span>
                </div>
                <div className="border-t border-zinc-800/80 pt-3 space-y-1.5">
                  <p className="text-xs font-bold text-white flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4 text-red-400" /> Motif déclaré : {selectedDispute.disputeReason}
                  </p>
                  <div className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-zinc-300 leading-relaxed italic">
                    "{selectedDispute.disputeDetails}"
                  </div>
                </div>
              </div>

              {/* Actions & Decision Gavel panel */}
              <div className="space-y-4">
                <h4 className="font-bold text-xs text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                  <Gavel className="h-4.5 w-4.5 text-zinc-400" /> Prendre une décision d'arbitrage
                </h4>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                    Note de motivation de la décision *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={arbitrationNote}
                    onChange={(e) => setArbitrationNote(e.target.value)}
                    placeholder="Saisissez la justification légale de l'arbitrage (ex: Livraison non-effectuée, produit cassé vérifié par le livreur, etc.)..."
                    className="w-full rounded-xl border border-zinc-850 px-3 py-2 text-xs focus:outline-none focus:border-amber-500 bg-[#0f0f11] text-zinc-200 shadow-inner transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <button
                    onClick={() => handleArbitrate("refund_buyer")}
                    disabled={isResolving}
                    className="rounded-xl border border-red-900/40 bg-red-950/20 hover:bg-red-950/40 text-red-400 font-bold py-3 text-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 animate-pulse"
                  >
                    {isResolving ? "Validation..." : "⚖️ Rembourser l'Acheteur"}
                  </button>
                  <button
                    onClick={() => handleArbitrate("payout_seller")}
                    disabled={isResolving}
                    className="rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 text-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isResolving ? "Validation..." : "⚖️ Verser les fonds au Vendeur"}
                  </button>
                </div>
              </div>

              {/* View entire contract link */}
              <div className="pt-2 text-center border-t border-zinc-800/80">
                <button
                  onClick={() => onSelectTransaction(selectedDispute)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-white transition-colors cursor-pointer"
                >
                  Consulter l'historique complet du contrat <ChevronRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          ) : (
            <div className="rounded-3xl border border-zinc-800 bg-[#161618] p-12 text-center text-zinc-500 text-xs">
              <Scale className="h-10 w-10 text-zinc-600 mx-auto mb-2" />
              Sélectionnez un litige à gauche pour démarrer la procédure d'arbitrage contradictoire.
            </div>
          )}
        </div>

      </div>

      {/* Audit Platform Transactions Table */}
      <div className="bg-[#161618] border border-zinc-800 rounded-3xl shadow-xl overflow-hidden mt-8">
        <div className="px-6 py-5 border-b border-zinc-850">
          <h3 className="font-bold text-xs text-zinc-300 uppercase tracking-widest flex items-center gap-2">
            <CheckSquare className="h-5 w-5 text-zinc-400" /> Audit de toutes les transactions de la plateforme ({transactions.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-850 text-left">
            <thead className="bg-[#0f0f11]">
              <tr>
                <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Objet / Titre</th>
                <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Vendeur / Acheteur</th>
                <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Montant</th>
                <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="bg-transparent divide-y divide-zinc-850">
              {transactions.map((tx) => (
                <tr
                  key={tx.id}
                  onClick={() => onSelectTransaction(tx)}
                  className="hover:bg-white/2 cursor-pointer transition-all"
                >
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-xs font-bold text-zinc-500">
                    {tx.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-xs font-bold text-white">{tx.title}</div>
                    <div className="text-[10px] text-zinc-500">{tx.category}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-300">
                    <div className="font-semibold flex items-center gap-1">
                      <span className="text-[10px] text-blue-400 font-bold uppercase">V:</span> {tx.sellerEmail}
                    </div>
                    <div className="font-semibold flex items-center gap-1 mt-1">
                      <span className="text-[10px] text-emerald-400 font-bold uppercase">A:</span> {tx.buyerEmail}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-xs font-bold text-white">
                    {formatAmount(tx.amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs">
                    {tx.status === TransactionStatus.DISPUTED ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">En litige</span>
                    ) : tx.status === TransactionStatus.COMPLETED ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Terminé</span>
                    ) : (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">{tx.status}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-semibold text-amber-400">
                    <span className="inline-flex items-center gap-1 hover:text-amber-300">
                      Inspecter <ChevronRight className="h-3 w-3" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
