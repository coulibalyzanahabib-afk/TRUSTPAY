/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ArrowLeft, Truck, Shield, Calendar, MapPin, 
  CheckCircle, AlertTriangle, ExternalLink, RefreshCw, 
  CreditCard, Send, PackageCheck, HeartHandshake, User, Lock, Mail
} from "lucide-react";
import { Transaction, TransactionStatus, UserRole } from "../types";

interface TrackingTimelineProps {
  transaction: Transaction;
  userRole: UserRole;
  onBack: () => void;
  onPayClick: (tx: Transaction) => void;
  onUpdateStatus: (txId: string, nextStatus: TransactionStatus, details?: { trackingNumber?: string; carrier?: string; disputeReason?: string; disputeDetails?: string }) => void;
}

export default function TrackingTimeline({
  transaction,
  userRole,
  onBack,
  onPayClick,
  onUpdateStatus,
}: TrackingTimelineProps) {
  const [carrier, setCarrier] = useState("Yango Delivery");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isShippingFormOpen, setIsShippingFormOpen] = useState(false);
  const [isDisputeFormOpen, setIsDisputeFormOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState("Objet non conforme ou endommagé");
  const [disputeDetails, setDisputeDetails] = useState("");
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);

  const formatAmount = (num: number) => {
    return num.toLocaleString("fr-FR") + " FCFA";
  };

  // Determine active step index for visual timeline
  const getStepIndex = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.CREATED: return 0;
      case TransactionStatus.PAID: return 1;
      case TransactionStatus.SHIPPED: return 2;
      case TransactionStatus.DELIVERED: return 3;
      case TransactionStatus.COMPLETED: return 4;
      case TransactionStatus.DISPUTED: return 3.5; // custom litigation state
      case TransactionStatus.RESOLVED_RELEASED: return 4;
      case TransactionStatus.RESOLVED_REFUNDED: return 4;
      default: return 0;
    }
  };

  const steps = [
    { label: "Création", desc: "Contrat d'escrow initié par le vendeur" },
    { label: "Séquestre", desc: "Fonds bloqués par TrustPay" },
    { label: "Expédition", desc: "Colis confié au livreur / transporteur" },
    { label: "Livraison", desc: "Livreur arrivé & objet inspecté" },
    { label: "Paiement Libéré", desc: "Fonds versés au vendeur" },
  ];

  const currentStepIndex = getStepIndex(transaction.status);

  const handleShip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingNumber) return;
    onUpdateStatus(transaction.id, TransactionStatus.SHIPPED, { trackingNumber, carrier });
    setIsShippingFormOpen(false);
  };

  const handleOpenDispute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!disputeDetails) return;
    onUpdateStatus(transaction.id, TransactionStatus.DISPUTED, { disputeReason, disputeDetails });
    setIsDisputeFormOpen(false);
  };

  const getStatusBadge = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.CREATED:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/25">En attente de dépôt</span>;
      case TransactionStatus.PAID:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">Fonds sécurisés (Séquestre)</span>;
      case TransactionStatus.SHIPPED:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Colis confié au Livreur</span>;
      case TransactionStatus.DELIVERED:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-400 border border-teal-500/20">Livreur arrivé - Inspection</span>;
      case TransactionStatus.COMPLETED:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Transaction validée</span>;
      case TransactionStatus.DISPUTED:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20">Litige Ouvert 🇨🇮</span>;
      case TransactionStatus.RESOLVED_RELEASED:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Litige résolu - Vendeur payé</span>;
      case TransactionStatus.RESOLVED_REFUNDED:
        return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/15 text-orange-300 border border-orange-500/30">Litige résolu - Acheteur remboursé</span>;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12 text-zinc-100">
      {/* Back to Dashboard */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-white mb-6 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" /> Retour aux Transactions
      </button>

      {/* Transaction Top Header Card */}
      <div className="rounded-3xl border border-zinc-800 bg-[#161618] p-6 shadow-xl mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-bold tracking-wider text-zinc-400 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded">
                ID: {transaction.id}
              </span>
              {getStatusBadge(transaction.status)}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {transaction.title}
            </h1>
            <p className="text-xs text-zinc-400">
              Contrat d'escrow tripartite créé le {new Date(transaction.createdAt).toLocaleDateString("fr-FR")} • Catégorie: {transaction.category}
            </p>
          </div>

          <div className="text-right flex flex-col items-start md:items-end shrink-0">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Total Escrow Séquestré</span>
            <span className="text-2xl sm:text-3xl font-mono font-bold text-amber-400">{formatAmount(transaction.amount)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Details & Information Panel */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Contact Details Card */}
          <div className="rounded-2xl border border-zinc-800 bg-[#161618] p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest border-b border-zinc-800/80 pb-2 mb-1 flex items-center gap-1.5">
              <User className="h-4 w-4 text-amber-500" /> Acteurs du Contrat
            </h3>
            
            {/* Seller info */}
            <div className="space-y-1">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">Vendeur</p>
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-zinc-800 text-zinc-300 text-xs font-bold flex items-center justify-center border border-zinc-700">
                  V
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{transaction.sellerEmail}</p>
                  {userRole === "seller" && <p className="text-[9px] text-amber-400 font-bold bg-amber-500/10 border border-amber-500/25 px-1.5 py-0.2 rounded inline-block">C'est vous</p>}
                </div>
              </div>
            </div>

            {/* Buyer info */}
            <div className="space-y-1 pt-2 border-t border-zinc-800/80">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">Acheteur</p>
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-full bg-zinc-800 text-zinc-300 text-xs font-bold flex items-center justify-center border border-zinc-700">
                  A
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{transaction.buyerEmail}</p>
                  {userRole === "buyer" && <p className="text-[9px] text-amber-400 font-bold bg-amber-500/10 border border-amber-500/25 px-1.5 py-0.2 rounded inline-block">C'est vous</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Shipping & Delivery Info Card */}
          <div className="rounded-2xl border border-zinc-800 bg-[#161618] p-5 space-y-4 shadow-xl">
            <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest border-b border-zinc-800/80 pb-2 mb-1 flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-amber-500" /> Logistique & Expédition
            </h3>

            <div className="space-y-1">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">Lieu de Livraison (Côte d'Ivoire)</p>
              <p className="text-xs text-zinc-300 font-medium leading-relaxed">
                {transaction.shippingAddress || "Non spécifiée"}
              </p>
            </div>

            {transaction.trackingNumber ? (
              <div className="space-y-2 pt-3 border-t border-zinc-800/80">
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">Service de Livraison</p>
                  <p className="text-xs font-bold text-white">{transaction.carrier || "Yango Delivery"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">Référence de Suivi / Livreur</p>
                  <p className="font-mono text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded inline-flex items-center gap-1 border border-indigo-500/20">
                    <Truck className="h-3.5 w-3.5" /> {transaction.trackingNumber}
                  </p>
                </div>
              </div>
            ) : (
              <div className="pt-2 border-t border-zinc-800/80 text-[11px] text-zinc-500 flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-zinc-500" /> En attente d'expédition par le vendeur
              </div>
            )}
          </div>

          {/* Object Description */}
          <div className="rounded-2xl border border-zinc-800 bg-[#161618] p-5 shadow-xl space-y-2">
            <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest border-b border-zinc-800/80 pb-2 flex items-center gap-1.5">
              Description de l'objet
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-medium">
              {transaction.description || "Aucune description supplémentaire fournie par le vendeur."}
            </p>
          </div>

        </div>

        {/* Right Column: Dynamic Progress & Actions Panel */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Visual Step Timeline Track */}
          {transaction.status !== TransactionStatus.DISPUTED && 
           transaction.status !== TransactionStatus.RESOLVED_REFUNDED && 
           transaction.status !== TransactionStatus.RESOLVED_RELEASED ? (
            <div className="rounded-3xl border border-zinc-800 bg-[#161618] p-6 shadow-xl">
              <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest mb-6">Suivi du Contrat</h3>
              
              {/* Stepper progress layout */}
              <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-4 md:px-2">
                
                {/* Visual horizontal track line for desktop */}
                <div className="hidden md:block absolute top-[15px] left-0 right-0 h-1 bg-zinc-800 -z-1" />
                <div 
                  className="hidden md:block absolute top-[15px] left-0 h-1 bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-500 -z-1" 
                  style={{ width: `${(currentStepIndex / 4) * 100}%` }}
                />

                {steps.map((step, idx) => {
                  const isCompleted = idx <= currentStepIndex;
                  const isCurrent = idx === currentStepIndex;

                  return (
                    <div key={idx} className="relative flex md:flex-col items-center gap-4 md:gap-2 text-left md:text-center w-full">
                      {/* Circle indicator */}
                      <div 
                        className={`h-8 w-8 rounded-full flex items-center justify-center font-mono font-bold text-xs shrink-0 border-2 transition-all ${
                          isCompleted 
                            ? isCurrent 
                              ? "bg-amber-500 text-black border-amber-500 ring-4 ring-amber-500/20 scale-110" 
                              : "bg-amber-500/10 text-amber-400 border-amber-500/25"
                            : "bg-zinc-900 text-zinc-600 border-zinc-800"
                        }`}
                      >
                        {isCompleted && !isCurrent ? "✓" : idx + 1}
                      </div>
                      
                      {/* Label block */}
                      <div className="space-y-0.5">
                        <p className={`text-xs font-bold transition-colors ${isCompleted ? "text-white" : "text-zinc-600"}`}>
                          {step.label}
                        </p>
                        <p className="text-[10px] text-zinc-500 leading-tight md:max-w-[120px] md:mx-auto">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Abidjan Live GPS Route Map */}
              {(transaction.status === TransactionStatus.SHIPPED || transaction.status === TransactionStatus.DELIVERED || transaction.status === TransactionStatus.COMPLETED) && (
                <div className="mt-8 pt-6 border-t border-zinc-800/80 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-[10px] text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-amber-500 animate-bounce" /> Carte de Livraison GPS (Abidjan)
                    </h4>
                    <span className="text-[10px] font-bold text-amber-400 animate-pulse bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 rounded">
                      {transaction.status === TransactionStatus.SHIPPED ? "🚚 Transit via Bd de la République" : transaction.status === TransactionStatus.DELIVERED ? "📍 Livreur arrivé à destination" : "✓ Livraison effectuée"}
                    </span>
                  </div>

                  {/* High fidelity inline mini-map simulation */}
                  <div className="relative h-32 bg-[#0d0d0f] rounded-2xl border border-zinc-800/80 overflow-hidden flex flex-col justify-end p-3">
                    {/* Map Grid Patterns */}
                    <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:12px_12px] opacity-25" />
                    
                    {/* SVG graphics of Route */}
                    <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 500 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Lagoon shape block */}
                      <path d="M 0 80 Q 250 50 500 85 L 500 100 L 0 100 Z" fill="#1d4ed8" fillOpacity="0.08" />
                      <text x="220" y="93" fill="#1d4ed8" fillOpacity="0.4" className="text-[8px] font-mono font-bold tracking-widest uppercase">LAGUNE ÉBRIÉ</text>
                      
                      {/* Secondary Roads */}
                      <path d="M 120 0 L 120 100" stroke="#1c1917" strokeWidth="2" strokeDasharray="3 3" />
                      <path d="M 380 0 L 380 100" stroke="#1c1917" strokeWidth="2" strokeDasharray="3 3" />
                      <path d="M 0 40 L 500 40" stroke="#1c1917" strokeWidth="2" strokeDasharray="4 4" />

                      {/* Main Delivery Route Line */}
                      <path d="M 40 40 Q 150 10 250 45 T 460 40" stroke="#27272a" strokeWidth="4" strokeLinecap="round" fill="none" />
                      
                      {/* Active glowing path */}
                      <path 
                        d="M 40 40 Q 150 10 250 45 T 460 40" 
                        stroke="#f59e0b" 
                        strokeWidth="4" 
                        strokeLinecap="round" 
                        strokeDasharray="450" 
                        strokeDashoffset={transaction.status === TransactionStatus.SHIPPED ? "225" : "0"}
                        className="transition-all duration-1000 ease-in-out"
                        fill="none" 
                      />

                      {/* Origin point: Plateau Boutique */}
                      <circle cx="40" cy="40" r="5" fill="#09090b" stroke="#f59e0b" strokeWidth="2" />
                      <circle cx="40" cy="40" r="10" fill="none" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.3" className="animate-ping" />
                      <text x="25" y="60" fill="#a1a1aa" className="text-[9px] font-bold font-sans">Boutique (Plateau)</text>

                      {/* Intermediate Point: Pont HKB */}
                      <circle cx="250" cy="45" r="3.5" fill="#27272a" stroke="#71717a" strokeWidth="1" />
                      <text x="228" y="32" fill="#52525b" className="text-[7.5px] font-extrabold uppercase font-mono">PONT HKB</text>

                      {/* Destination point: Buyer Home */}
                      <circle cx="460" cy="40" r="5" fill="#09090b" stroke={transaction.status === TransactionStatus.SHIPPED ? "#3f3f46" : "#f59e0b"} strokeWidth="2" />
                      {transaction.status !== TransactionStatus.SHIPPED && (
                        <circle cx="460" cy="40" r="10" fill="none" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.3" className="animate-ping" />
                      )}
                      <text x="400" y="60" fill="#a1a1aa" className="text-[9px] font-bold font-sans text-right">Client (Cocody Vallon)</text>

                      {/* Deliverer Avatar */}
                      {transaction.status === TransactionStatus.SHIPPED ? (
                        <g>
                          {/* Moving along path */}
                          <circle cx="160" cy="20" r="11" fill="#f59e0b" className="animate-pulse" />
                          <text x="153" y="24" className="text-[11px] select-none">🏍️</text>
                        </g>
                      ) : (
                        <g>
                          {/* Arrived at destination */}
                          <circle cx="460" cy="20" r="11" fill="#10b981" />
                          <text x="453" y="24" className="text-[11px] select-none">🏍️</text>
                        </g>
                      )}
                    </svg>

                    {/* Footer text panel over map */}
                    <div className="relative z-10 w-full bg-zinc-950/80 backdrop-blur-sm rounded-xl p-2 border border-zinc-800/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] text-zinc-300 font-medium">
                          {transaction.status === TransactionStatus.SHIPPED 
                            ? "Livreur Yango en cours de transit vers le Pont HKB..." 
                            : "Colis en cours d'inspection finale par l'acheteur chez lui."}
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-zinc-500">Mise à jour : il y a 1 min</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Custom Dispute banner
            <div className="rounded-3xl border border-red-500/20 bg-red-950/15 p-6 shadow-xl space-y-4">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center shrink-0 border border-red-500/25">
                  <AlertTriangle className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-bold text-red-400 text-base">Séquestre Bloqué en Litige 🇨🇮</h3>
                  <p className="text-xs text-zinc-300 leading-relaxed mt-1">
                    Cette transaction a été bloquée le {transaction.disputeDate ? new Date(transaction.disputeDate).toLocaleDateString("fr-FR") : "récemment"} pour cause de : <strong className="underline text-red-400">{transaction.disputeReason}</strong>. Les fonds de {formatAmount(transaction.amount)} sont consignés en sécurité jusqu'à l'arbitrage.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-black/40 rounded-2xl border border-zinc-800 text-xs text-zinc-300 space-y-2">
                <p className="font-bold text-white flex items-center gap-1.5"><Shield className="h-4 w-4 text-red-400" /> Preuves partagées par l'acheteur :</p>
                <p className="italic font-medium text-zinc-400 bg-zinc-900/60 p-3 rounded-lg border border-zinc-850">"{transaction.disputeDetails || "Aucun commentaire additionnel."}"</p>
                
                {transaction.status === TransactionStatus.DISPUTED ? (
                  <div className="pt-2 border-t border-zinc-850 text-zinc-500 flex items-center justify-between text-[11px]">
                    <span>En attente de résolution par l'Administrateur TrustPay...</span>
                    <span className="font-bold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-0.5 rounded">Arbitrage actif</span>
                  </div>
                ) : (
                  <div className="pt-2 border-t border-zinc-850 space-y-1 text-[11px]">
                    <p className="font-bold text-white">Résolution du litige :</p>
                    <p className="text-zinc-400"><strong>Note d'arbitrage :</strong> {transaction.disputeResolutionNote || "Dossier instruit et résolu."}</p>
                    <p className="font-bold text-amber-400">Statut de sortie : {transaction.status === TransactionStatus.RESOLVED_RELEASED ? "Libéré au Vendeur" : "Remboursé à l'Acheteur"}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Interactive User Role Actions Engine */}
          <div className="rounded-3xl border border-zinc-800 bg-[#161618] p-6 shadow-xl space-y-6">
            <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-zinc-800/80 pb-3">
              <HeartHandshake className="h-4 w-4 text-amber-500" /> Actions disponibles pour vous ({userRole === "seller" ? "Vendeur" : userRole === "buyer" ? "Acheteur" : "Visiteur"})
            </h3>

            {/* CASE 1: CREATED (Awaiting Payment) */}
            {transaction.status === TransactionStatus.CREATED && (
              <div className="space-y-4">
                {userRole === "buyer" ? (
                  <div className="space-y-4">
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Le vendeur a initié la transaction. Pour sécuriser l'achat, vous devez déposer les fonds sur le séquestre sécurisé de TrustPay via votre Mobile Money (Wave, Orange, MTN ou Moov). L'argent sera consigné en toute sécurité et ne sera versé au vendeur que lorsque vous aurez validé la conformité de l'objet.
                    </p>
                    <button
                      onClick={() => onPayClick(transaction)}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-3.5 shadow-lg shadow-amber-500/10 transition-all cursor-pointer text-sm"
                    >
                      <CreditCard className="h-4.5 w-4.5" /> Payer & Séquestrer {formatAmount(transaction.amount)}
                    </button>
                  </div>
                ) : userRole === "seller" ? (
                  <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/15 text-xs text-amber-400 leading-normal space-y-2">
                    <p className="font-bold flex items-center gap-1.5">📢 En attente du dépôt de l'Acheteur</p>
                    <p>Votre contrat est prêt. L'acheteur doit effectuer le dépôt sécurisé par Mobile Money. Vous devez livrer ou expédier l'objet uniquement après validation de son paiement séquestre par la plateforme.</p>
                    <p className="font-bold text-white text-[10px] uppercase tracking-wider pt-1">💡 Astuce de test :</p>
                    <p className="text-zinc-400">Sélectionnez le rôle <strong>"Acheteur"</strong> dans la barre noire du haut pour payer la transaction et débloquer l'expédition !</p>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500">Sélectionnez le rôle <strong>"Acheteur"</strong> ou <strong>"Vendeur"</strong> en haut de l'écran pour interagir avec le prototype.</p>
                )}
              </div>
            )}

            {/* CASE 2: PAID (Awaiting Shipping) */}
            {transaction.status === TransactionStatus.PAID && (
              <div className="space-y-4">
                {userRole === "seller" ? (
                  <div className="space-y-4">
                    <p className="text-xs text-zinc-400">
                      Les fonds de l'acheteur sont garantis et séquestrés sur TrustPay. Vous pouvez procéder à l'expédition ou envoyer le livreur à l'adresse indiquée en toute confiance. Saisissez les coordonnées de livraison pour notifier l'acheteur.
                    </p>
                    
                    {!isShippingFormOpen ? (
                      <button
                        onClick={() => setIsShippingFormOpen(true)}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-3 transition-all cursor-pointer text-xs"
                      >
                        <Truck className="h-4 w-4" /> Confier au livreur / Entrer les détails
                      </button>
                    ) : (
                      <form onSubmit={handleShip} className="p-4 bg-black/40 rounded-2xl border border-zinc-800 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Service de Livraison</label>
                            <select
                              value={carrier}
                              onChange={(e) => setCarrier(e.target.value)}
                              className="w-full rounded-lg border border-zinc-800 bg-[#161618] px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                            >
                              <option value="Yango Delivery">Yango Delivery (Moto)</option>
                              <option value="Livreur Moto Privé">Livreur Moto Privé</option>
                              <option value="Jumia Express">Jumia Express</option>
                              <option value="Gbaka Express">Gbaka Express (Inter-villes)</option>
                              <option value="Poste de Côte d'Ivoire">Poste de Côte d'Ivoire (ColiPoste)</option>
                            </select>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Référence / Nom du Livreur *</label>
                            <input
                              type="text"
                              required
                              value={trackingNumber}
                              onChange={(e) => setTrackingNumber(e.target.value)}
                              placeholder="Ex: CI-YANGO-8492A, Amadou (070788...)"
                              className="w-full rounded-lg border border-zinc-800 bg-[#161618] px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setIsShippingFormOpen(false)}
                            className="py-2 px-4 rounded-lg border border-zinc-800 hover:bg-zinc-800 text-xs font-bold text-zinc-400 cursor-pointer"
                          >
                            Annuler
                          </button>
                          <button
                            type="submit"
                            className="py-2 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-xs font-bold text-black flex items-center gap-1.5 cursor-pointer"
                          >
                            <Send className="h-3.5 w-3.5" /> Enregistrer & Notifier l'Acheteur
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                ) : userRole === "buyer" ? (
                  <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20 text-xs text-blue-400 leading-normal space-y-2">
                    <p className="font-bold flex items-center gap-1.5">✓ Fonds consignés en Séquestre TrustPay</p>
                    <p>Le vendeur a été averti que votre argent est bloqué en sécurité. Il prépare actuellement la livraison ou l'envoi du colis.</p>
                    <p className="font-bold text-white text-[10px] uppercase tracking-wider pt-1">💡 Astuce de test :</p>
                    <p className="text-zinc-400">Sélectionnez le rôle <strong>"Vendeur"</strong> en haut de l'écran pour simuler la remise au livreur Yango.</p>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500">Sélectionnez un rôle utilisateur en haut pour interagir.</p>
                )}
              </div>
            )}

            {/* CASE 3: SHIPPED (Awaiting Delivery confirmation) */}
            {transaction.status === TransactionStatus.SHIPPED && (
              <div className="space-y-4">
                <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 text-xs text-indigo-300 space-y-1">
                  <p className="font-bold">🏍️ Colis confié au service de livraison</p>
                  <p className="text-zinc-400">Livreur : <strong>{transaction.carrier}</strong> • Référence / Contact : <strong className="font-mono bg-zinc-950 border border-zinc-800 text-zinc-200 px-1.5 py-0.5 rounded">{transaction.trackingNumber}</strong></p>
                </div>

                {userRole === "buyer" ? (
                  <div className="space-y-4">
                    <p className="text-xs text-zinc-400">
                      Le livreur est en route. Dès que vous recevez l'objet, inspectez-le soigneusement avant que le livreur ne reparte. S'il est en parfait état et correspond aux photos du Djassa, validez pour débloquer les fonds au vendeur. En cas d'anomalie ou d'arnaque, refusez l'objet ou ouvrez un litige immédiatement.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => onUpdateStatus(transaction.id, TransactionStatus.COMPLETED)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold px-5 py-3 transition-all cursor-pointer text-xs animate-pulse"
                      >
                        <PackageCheck className="h-4.5 w-4.5" /> Libérer l'argent (Objet reçu & conforme)
                      </button>
                      <button
                        onClick={() => setIsDisputeFormOpen(true)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-500/30 hover:bg-red-950/20 text-red-400 font-bold px-5 py-3 transition-all cursor-pointer text-xs"
                      >
                        <AlertTriangle className="h-4.5 w-4.5" /> Ouvrir un Litige
                      </button>
                    </div>
                  </div>
                ) : userRole === "seller" ? (
                  <div className="space-y-3">
                    <p className="text-xs text-zinc-400">
                      Vous avez confié le produit au livreur. Vous pouvez accélérer artificiellement la simulation pour forcer le statut de livraison pour tester le processus de réception de l'acheteur.
                    </p>
                    <button
                      onClick={() => onUpdateStatus(transaction.id, TransactionStatus.DELIVERED)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-200 font-bold px-4 py-2.5 transition-all text-xs cursor-pointer shadow"
                    >
                      ⚡ Simuler l'arrivée du livreur chez l'Acheteur
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500">Sélectionnez un rôle pour tester.</p>
                )}
              </div>
            )}

            {/* CASE 4: DELIVERED (Awaiting approval or dispute) */}
            {transaction.status === TransactionStatus.DELIVERED && (
              <div className="space-y-4">
                {userRole === "buyer" ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-teal-500/10 rounded-2xl border border-teal-500/20 text-xs text-teal-300 space-y-1">
                      <p className="font-bold flex items-center gap-1.5">🏍️ Le livreur est arrivé chez vous</p>
                      <p className="text-zinc-400">Veuillez inspecter l'objet en main propre. Votre validation finale va débloquer l'argent Mobile Money et l'envoyer sur le compte du vendeur.</p>
                    </div>

                    {!isDisputeFormOpen ? (
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => onUpdateStatus(transaction.id, TransactionStatus.COMPLETED)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold px-6 py-3.5 shadow-lg transition-all cursor-pointer text-xs animate-pulse"
                        >
                          <PackageCheck className="h-4.5 w-4.5" /> Libérer l'argent (Objet Conforme)
                        </button>
                        <button
                          onClick={() => setIsDisputeFormOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-500/30 hover:bg-red-950/20 text-red-400 font-bold px-5 py-3 transition-all cursor-pointer text-xs"
                        >
                          <AlertTriangle className="h-4.5 w-4.5" /> Déclarer une arnaque / Litige
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleOpenDispute} className="p-4 bg-black/40 rounded-2xl border border-zinc-800 space-y-4">
                        <div className="space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Motif du litige</label>
                            <select
                              value={disputeReason}
                              onChange={(e) => setDisputeReason(e.target.value)}
                              className="w-full rounded-lg border border-zinc-800 bg-[#161618] px-3 py-2 text-xs text-white focus:outline-none"
                            >
                              <option value="Objet non conforme ou endommagé">Objet non conforme (Casse, panne, etc.)</option>
                              <option value="Colis incomplet">Colis incomplet (Pièces manquantes)</option>
                              <option value="Tentative d'arnaque / Faux produit">Contrefaçon ou arnaque manifeste</option>
                              <option value="Agression / Comportement suspect du livreur">Problème lors du rendez-vous physique</option>
                            </select>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Détails de votre déclaration *</label>
                            <textarea
                              required
                              rows={3}
                              value={disputeDetails}
                              onChange={(e) => setDisputeDetails(e.target.value)}
                              placeholder="Expliquez précisément le problème et donnez les faits à l'administrateur TrustPay..."
                              className="w-full rounded-lg border border-zinc-800 bg-[#161618] px-3 py-2 text-xs text-white focus:outline-none"
                            />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setIsDisputeFormOpen(false)}
                            className="py-2 px-4 rounded-lg border border-zinc-800 hover:bg-zinc-800 text-xs font-bold text-zinc-400 cursor-pointer"
                          >
                            Annuler
                          </button>
                          <button
                            type="submit"
                            className="py-2 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
                          >
                            Ouvrir Officiellement le Litige
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                ) : userRole === "seller" ? (
                  <div className="p-4 bg-zinc-900/60 rounded-2xl border border-zinc-800 text-xs text-zinc-400 space-y-1.5">
                    <p className="font-bold text-white">📦 Le livreur est chez l'acheteur</p>
                    <p>L'acheteur inspecte actuellement le produit. Dès qu'il valide, l'argent sera immédiatement transféré sur votre solde vendeur.</p>
                    <p className="font-bold text-white text-[10px] uppercase tracking-wider pt-1">💡 Astuce de test :</p>
                    <p className="text-zinc-400">Sélectionnez le rôle <strong>"Acheteur"</strong> en haut pour tester la validation ou l'ouverture d'un litige.</p>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">Sélectionnez un rôle pour tester.</p>
                )}
              </div>
            )}

            {/* CASE 5: DISPUTED */}
            {transaction.status === TransactionStatus.DISPUTED && (
              <div className="space-y-4">
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Le gel de sécurité TrustPay protège votre argent. Nos administrateurs d'Abidjan instruisent actuellement le litige.
                </p>
                <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/15 text-xs text-amber-400 leading-normal space-y-2">
                  <p className="font-bold flex items-center gap-1.5">🛡️ Arbitrage TrustPay en cours</p>
                  <p>Pour débloquer la situation, vous devez utiliser le tableau de bord d'arbitrage administrateur.</p>
                  <p className="font-bold text-white text-[10px] uppercase tracking-wider pt-1">💡 Astuce de test :</p>
                  <p className="text-zinc-400">Sélectionnez le rôle <strong>"Arbitrage Admin"</strong> dans la barre noire du haut pour décider de rembourser l'acheteur ou de verser les fonds au vendeur !</p>
                </div>
              </div>
            )}

            {/* CASE 6: COMPLETED */}
            {transaction.status === TransactionStatus.COMPLETED && (
              <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-xs text-emerald-400 space-y-3">
                <p className="font-bold flex items-center gap-1.5">🎉 Transaction Terminée avec Succès</p>
                <p>L'acheteur a validé la conformité de l'objet. Les fonds de <strong>{formatAmount(transaction.amount)}</strong> ont été reversés sur le compte du vendeur de manière sécurisée et définitive.</p>
                <button
                  type="button"
                  onClick={() => setIsCertificateOpen(true)}
                  className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-3 py-2 text-xs transition-colors cursor-pointer"
                >
                  📜 Voir le Certificat de Clôture Officiel
                </button>
              </div>
            )}

            {/* CASE 7: RESOLVED */}
            {(transaction.status === TransactionStatus.RESOLVED_RELEASED || transaction.status === TransactionStatus.RESOLVED_REFUNDED) && (
              <div className="p-4 bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 space-y-3 rounded-2xl">
                <p className="font-bold text-white">⚖️ Arbitrage Clôturé par TrustPay</p>
                <p>Le litige a été résolu officiellement. Décision finale : <strong>{transaction.status === TransactionStatus.RESOLVED_RELEASED ? "Libération des fonds au vendeur" : "Remboursement intégral de l'acheteur"}</strong>.</p>
                <button
                  type="button"
                  onClick={() => setIsCertificateOpen(true)}
                  className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 px-3 py-2 text-xs transition-colors cursor-pointer"
                >
                  📜 Voir le Certificat de Litige & Arbitrage
                </button>
              </div>
            )}

          </div>

          {/* Interactive Live Logs Box */}
          <div className="rounded-3xl border border-zinc-800 bg-[#161618] p-6 shadow-xl space-y-4">
            <h3 className="font-bold text-xs text-zinc-400 uppercase tracking-widest">Historique des Événements du Contrat</h3>
            <div className="flow-root">
              <ul className="-mb-8">
                {transaction.timeline.map((event, eventIdx) => (
                  <li key={eventIdx}>
                    <div className="relative pb-8">
                      {eventIdx !== transaction.timeline.length - 1 ? (
                        <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-zinc-800" aria-hidden="true" />
                      ) : null}
                      <div className="relative flex space-x-3">
                        <div>
                          <span className="h-8 w-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-400">
                            {eventIdx + 1}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0 pt-1.5">
                          <div className="text-xs font-bold text-white flex justify-between gap-2">
                            <span>{event.label}</span>
                            <span className="text-[9px] font-mono text-zinc-500 font-normal">
                              {new Date(event.date).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 mt-1 leading-normal">
                            {event.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>

      {/* Dynamic Trust Certificate Modal overlay */}
      {isCertificateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#0f0f11] rounded-3xl border border-amber-500/30 overflow-hidden shadow-2xl relative">
            
            {/* Holographic Header Deco */}
            <div className="h-1.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500" />
            
            <div className="p-6 sm:p-8 space-y-6 text-center">
              
              {/* Logo / Badge */}
              <div className="mx-auto h-16 w-16 rounded-full bg-amber-500/10 border-2 border-amber-500/30 flex items-center justify-center text-amber-400">
                <Shield className="h-8 w-8 text-amber-500 animate-pulse" />
              </div>

              {/* Title */}
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold uppercase tracking-widest text-amber-400">Certificat Officiel de Clôture</h3>
                <h2 className="text-lg font-bold text-white tracking-tight">Garantie d'Escrow Tripartite TrustPay</h2>
              </div>

              {/* Certificate content paper */}
              <div className="bg-zinc-950/80 rounded-2xl p-5 border border-zinc-900 text-left space-y-3.5 relative overflow-hidden">
                {/* Watermark Logo */}
                <div className="absolute right-3 bottom-3 text-[56px] opacity-[0.03] pointer-events-none font-extrabold tracking-tighter uppercase font-mono select-none">
                  TRUSTPAY
                </div>

                <div className="flex justify-between items-center border-b border-zinc-900 pb-2.5">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Identifiant de deal</span>
                  <span className="font-mono text-xs font-bold text-zinc-300">{transaction.id}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Objet du contrat</span>
                  <p className="text-xs font-bold text-white">{transaction.title}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-1.5">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Acheteur</span>
                    <span className="text-xs font-semibold text-zinc-300 block truncate">{transaction.buyerEmail}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Vendeur</span>
                    <span className="text-xs font-semibold text-zinc-300 block truncate">{transaction.sellerEmail}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-1.5 border-t border-zinc-900 pt-2.5">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Fonds Garantis</span>
                    <span className="font-mono text-sm font-bold text-amber-400 block">{formatAmount(transaction.amount)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block">Statut Final</span>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 block">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" /> CONFORME & LIBÉRÉ
                    </span>
                  </div>
                </div>

                {/* Simulated cryptographic hash signature block */}
                <div className="bg-[#161618] rounded-lg p-2.5 border border-zinc-850 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-500 uppercase">Clé Signature UEMOA :</span>
                  <span className="text-zinc-400 font-bold">SHA256: 7ab8f0e9...cf41e8c9</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setIsCertificateOpen(false)}
                  className="w-1/2 py-3 rounded-xl border border-zinc-800 hover:bg-zinc-900 text-xs font-bold text-zinc-400 cursor-pointer transition-all"
                >
                  Fermer
                </button>
                <button
                  onClick={() => {
                    alert("📄 Impression lancée ! Votre navigateur simule la génération de l'acte de transfert de propriété TrustPay.");
                  }}
                  className="w-1/2 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-xs font-bold text-black cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/10"
                >
                  Imprimer le reçu
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
