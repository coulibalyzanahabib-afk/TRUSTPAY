/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ShieldCheck, Clock, CheckCircle, AlertTriangle, 
  ChevronRight, BarChart3, Inbox, HelpCircle, ChevronDown, ChevronUp
} from "lucide-react";
import { Transaction, TransactionStatus } from "../types";

interface BuyerDashboardProps {
  transactions: Transaction[];
  onSelectTransaction: (tx: Transaction) => void;
}

export default function BuyerDashboard({
  transactions,
  onSelectTransaction,
}: BuyerDashboardProps) {
  const buyerEmail = "coulibalyzanahabib@gmail.com";
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Comment fonctionne le séquestre TrustPay ?",
      answer: "Dès que le vendeur crée un contrat, vous recevez une invitation à sécuriser les fonds. Votre paiement est alors consigné et bloqué en toute sécurité par TrustPay. Le vendeur prépare et expédie le colis en sachant que les fonds sont garantis. L'argent ne lui est reversé que lorsque vous confirmez la bonne réception et conformité de l'objet."
    },
    {
      question: "Quels sont les moyens de paiement Mobile Money acceptés ?",
      answer: "Pour faciliter les transactions partout en Côte d'Ivoire, nous intégrons nativement Wave, Orange Money, MTN Mobile Money et Moov Money. Le rechargement du séquestre se fait instantanément et en toute sécurité."
    },
    {
      question: "Que faire si l'objet livré ne correspond pas ou est endommagé ?",
      answer: "Ne validez surtout pas la transaction ! Cliquez sur 'Déclarer un litige' dans le suivi de votre commande. Les fonds resteront bloqués sous séquestre et l'équipe d'arbitrage de TrustPay à Abidjan interviendra pour étudier le dossier (photos, descriptifs) et procéder au remboursement ou à la libération des fonds."
    },
    {
      question: "Y a-t-il des frais pour l'acheteur ?",
      answer: "Les frais de TrustPay sont généralement configurés lors de la création du contrat. Ils couvrent la sécurisation bancaire des fonds, la couverture d'assurance et la gestion d'arbitrage en cas de problème. Les détails des frais sont affichés de manière transparente avant que vous n'effectuiez votre dépôt."
    },
    {
      question: "La livraison à Abidjan ou en intérieur est-elle suivie ?",
      answer: "Oui ! Dès que le vendeur confie le colis à un livreur (comme Yango ou un transporteur partenaire), vous bénéficiez d'une carte de suivi GPS en direct sur votre interface pour suivre le transit jusqu'à votre domicile ou point de rencontre."
    }
  ];

  // Filter transactions where user is the buyer
  const buyerTransactions = transactions.filter(
    (tx) => tx.buyerEmail === buyerEmail || tx.id === "TX-4820-MA" // Include second mock for demo
  );

  // Statistics
  const activeEscrowAmount = buyerTransactions
    .filter(tx => [
      TransactionStatus.PAID, 
      TransactionStatus.SHIPPED, 
      TransactionStatus.DELIVERED, 
      TransactionStatus.DISPUTED
    ].includes(tx.status))
    .reduce((acc, curr) => acc + curr.amount, 0);

  const completedAmount = buyerTransactions
    .filter(tx => tx.status === TransactionStatus.COMPLETED || tx.status === TransactionStatus.RESOLVED_RELEASED)
    .reduce((acc, curr) => acc + curr.amount, 0);

  const formatAmount = (num: number) => {
    return num.toLocaleString("fr-FR") + " FCFA";
  };

  const getStatusBadge = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.CREATED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/25">À payer</span>;
      case TransactionStatus.PAID:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Fonds sécurisés</span>;
      case TransactionStatus.SHIPPED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Livreur en route</span>;
      case TransactionStatus.DELIVERED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-500/10 text-teal-400 border border-teal-200">Livreur arrivé - À valider</span>;
      case TransactionStatus.COMPLETED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Terminé</span>;
      case TransactionStatus.DISPUTED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">En litige 🇨🇮</span>;
      case TransactionStatus.RESOLVED_RELEASED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Résolu (Payé)</span>;
      case TransactionStatus.RESOLVED_REFUNDED:
        return <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-500/15 text-orange-300 border border-orange-500/30">Résolu (Remboursé)</span>;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12 space-y-8 text-zinc-100">
      
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Tableau de Bord Acheteur 🇨🇮
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
          Suivez vos colis Djassa, sécurisez vos dépôts par Mobile Money et ne libérez l'argent qu'après inspection de l'objet.
        </p>
      </div>

      {/* Meta Logged Info */}
      <div className="p-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-amber-400 text-xs flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
        <span>Espace Acheteur : <strong>{buyerEmail}</strong> (Compte TrustPay)</span>
      </div>

      {/* Financial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        
        {/* Card 1: Active Escrows secured */}
        <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Vos fonds sécurisés</span>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-white">{formatAmount(activeEscrowAmount)}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            🔒 L'argent est bloqué en toute sécurité par TrustPay. Le vendeur n'aura vos FCFA que si vous confirmez que le produit est conforme à la livraison.
          </p>
        </div>

        {/* Card 2: Completed Payments */}
        <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Total Validé & Libéré</span>
              <p className="text-2xl sm:text-3xl font-mono font-bold text-white">{formatAmount(completedAmount)}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-zinc-800 text-zinc-300 flex items-center justify-center">
              <CheckCircle className="h-5 w-5" />
            </div>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Transactions terminées avec succès. Les fonds ont été reversés aux vendeurs après réception et conformité de vos achats.
          </p>
        </div>

      </div>

      {/* Buyer Contracts table */}
      <div className="bg-[#161618] border border-zinc-800 rounded-3xl shadow-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-zinc-850">
          <h3 className="font-bold text-xs text-zinc-300 uppercase tracking-widest flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-zinc-400" /> Vos contrats d'achat sécurisés ({buyerTransactions.length})
          </h3>
        </div>

        {buyerTransactions.length === 0 ? (
          <div className="p-12 text-center text-zinc-500 text-sm">
            <Inbox className="h-10 w-10 text-zinc-600 mx-auto mb-2" />
            Vous n'avez aucun contrat d'achat pour le moment.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-850 text-left">
              <thead className="bg-[#0f0f11]">
                <tr>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Objet / Titre</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Vendeur</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Montant</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="bg-transparent divide-y divide-zinc-850">
                {buyerTransactions.map((tx) => (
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
                      {tx.sellerEmail}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-xs font-bold text-white">
                      {formatAmount(tx.amount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(tx.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-semibold text-amber-400">
                      <span className="inline-flex items-center gap-1 hover:text-amber-300">
                        {tx.status === TransactionStatus.CREATED ? "Sécuriser / Payer" : "Suivre"} <ChevronRight className="h-3 w-3" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Interactive FAQ Accordion */}
      <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="border-b border-zinc-850 pb-4">
          <h3 className="font-bold text-xs text-zinc-300 uppercase tracking-widest flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-amber-500" /> Questions Fréquentes (FAQ) - TrustPay
          </h3>
          <p className="text-[11px] text-zinc-400 mt-1">
            Tout ce qu'il faut savoir sur l'achat sécurisé par séquestre en Côte d'Ivoire.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div 
                key={index} 
                className="border border-zinc-850 rounded-2xl overflow-hidden transition-all bg-[#0f0f11]/40 hover:bg-[#0f0f11]/60"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full flex justify-between items-center p-4 text-left font-medium transition-colors cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-zinc-200 hover:text-white transition-colors">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 text-amber-500 shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-zinc-500 shrink-0 ml-4" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-zinc-400 leading-relaxed border-t border-zinc-850/50 pt-3 bg-black/10">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
