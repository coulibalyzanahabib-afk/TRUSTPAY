/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  PlusCircle, ShieldCheck, ArrowUpRight, TrendingUp, Clock, 
  CheckCircle, AlertTriangle, ChevronRight, BarChart3, Wallet, Users 
} from "lucide-react";
import { Transaction, TransactionStatus } from "../types";

interface SellerDashboardProps {
  transactions: Transaction[];
  onSelectTransaction: (tx: Transaction) => void;
  onCreateNewClick: () => void;
}

export default function SellerDashboard({
  transactions,
  onSelectTransaction,
  onCreateNewClick,
}: SellerDashboardProps) {
  const sellerEmail = "vendeur.premium@example.com";
  const [payoutSuccess, setPayoutSuccess] = useState<string | null>(null);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  
  // Filter transactions owned by this seller
  const sellerTransactions = transactions.filter(
    (tx) => tx.sellerEmail === sellerEmail || tx.id === "TX-7391-OP" // Include first mock for demo
  );

  // Financial calculations
  const availableBalance = sellerTransactions
    .filter(tx => tx.status === TransactionStatus.COMPLETED || tx.status === TransactionStatus.RESOLVED_RELEASED)
    .reduce((acc, curr) => acc + curr.amount, 0);

  const escrowedBalance = sellerTransactions
    .filter(tx => [
      TransactionStatus.PAID, 
      TransactionStatus.SHIPPED, 
      TransactionStatus.DELIVERED, 
      TransactionStatus.DISPUTED
    ].includes(tx.status))
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalVolume = sellerTransactions.reduce((acc, curr) => acc + curr.amount, 0);

  const formatAmount = (num: number) => {
    return num.toLocaleString("fr-FR") + " FCFA";
  };

  const handleWithdraw = () => {
    if (availableBalance <= 0) return;
    setIsWithdrawing(true);
    setTimeout(() => {
      setIsWithdrawing(false);
      setPayoutSuccess(`Le retrait de ${formatAmount(availableBalance)} a été transféré avec succès vers votre numéro Wave (+225 0707883921) !`);
      setTimeout(() => setPayoutSuccess(null), 6000);
    }, 1500);
  };

  const getStatusBadge = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.CREATED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/25">Attente dépôt</span>;
      case TransactionStatus.PAID:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Séquestré</span>;
      case TransactionStatus.SHIPPED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Livreur en route</span>;
      case TransactionStatus.DELIVERED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-500/20">Livreur arrivé</span>;
      case TransactionStatus.COMPLETED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Terminé</span>;
      case TransactionStatus.DISPUTED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">Litige 🇨🇮</span>;
      case TransactionStatus.RESOLVED_RELEASED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Résolu (Payé)</span>;
      case TransactionStatus.RESOLVED_REFUNDED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-500/15 text-orange-300 border border-orange-500/30">Résolu (Remboursé)</span>;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12 space-y-8 text-zinc-100">
      
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Tableau de Bord Vendeur 🇨🇮
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Gérez vos deals de vente au Djassa, suivez vos livreurs et retirez vos fonds directement vers vos comptes Mobile Money.
          </p>
        </div>
        <button
          onClick={onCreateNewClick}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black py-3.5 px-5 text-sm font-bold transition-all shadow-md hover:scale-[1.01] cursor-pointer"
        >
          <PlusCircle className="h-5 w-5 text-black" /> Nouveau Contrat Séquestre
        </button>
      </div>

      {/* Meta Logged Info */}
      <div className="p-3.5 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-blue-400 text-xs flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse shrink-0" />
        <span>Vendeur connecté : <strong>{sellerEmail}</strong> (Compte TrustPay Pro vérifié)</span>
      </div>

      {/* Retrait Notification banner */}
      {payoutSuccess && (
        <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2 animate-fade-in">
          <CheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{payoutSuccess}</span>
        </div>
      )}

      {/* Financial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        
        {/* Card 1: Available Balance */}
        <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Solde Retirable</span>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-white">{formatAmount(availableBalance)}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <div className="border-t border-zinc-800/80 pt-3 flex justify-between items-center text-xs text-amber-400 font-semibold">
            <span>✓ Prêt pour retrait Mobile Money</span>
            <button 
              disabled={availableBalance === 0 || isWithdrawing}
              onClick={handleWithdraw}
              className="text-[10px] bg-amber-500 text-black hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:border-zinc-800 border border-zinc-800 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer shadow-sm"
            >
              {isWithdrawing ? "Retrait..." : "Retirer"}
            </button>
          </div>
        </div>

        {/* Card 2: Escrowed Balance */}
        <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Solde sous Séquestre</span>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-white">{formatAmount(escrowedBalance)}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            🔒 Fonds bloqués en toute sécurité sur le compte d'escrow TrustPay, en attente d'inspection finale par l'acheteur.
          </p>
        </div>

        {/* Card 3: Gross Volume */}
        <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Volume Total Sécurisé</span>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-white">{formatAmount(totalVolume)}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Certification de Sécurité TrustPay UEMOA
          </div>
        </div>

      </div>

      {/* Transactions list Table card */}
      <div className="bg-[#161618] border border-zinc-800 rounded-3xl shadow-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-zinc-850 flex items-center justify-between">
          <h3 className="font-bold text-xs text-zinc-300 uppercase tracking-widest flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-zinc-400" /> Liste de vos contrats de vente ({sellerTransactions.length})
          </h3>
        </div>

        {sellerTransactions.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <p className="text-zinc-500 text-sm">Vous n'avez aucun contrat de vente en cours.</p>
            <button
              onClick={onCreateNewClick}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              Créer votre première transaction <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-850 text-left">
              <thead className="bg-[#0f0f11]">
                <tr>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Objet / Titre</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Acheteur</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Montant</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="bg-transparent divide-y divide-zinc-850">
                {sellerTransactions.map((tx) => (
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
                    <td className="px-6 py-4 whitespace-nowrap text-xs text-zinc-300 font-medium">
                      {tx.buyerEmail}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-xs font-bold text-white">
                      {formatAmount(tx.amount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(tx.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-semibold text-amber-400">
                      <span className="inline-flex items-center gap-1 hover:text-amber-300">
                        Gérer <ChevronRight className="h-3 w-3" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
