/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ShieldCheck, Lock, Smartphone, CheckCircle2, ArrowRight, X, Info } from "lucide-react";
import { Transaction } from "../types";

interface PaymentModalProps {
  transaction: Transaction;
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

type Operator = "wave" | "orange" | "mtn" | "moov";

export default function PaymentModal({ transaction, isOpen, onClose, onPaymentSuccess }: PaymentModalProps) {
  const [operator, setOperator] = useState<Operator>("wave");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [payerName, setPayerName] = useState("Coulibaly Zana Habib");
  const [paymentStep, setPaymentStep] = useState<"input" | "processing" | "success">("input");
  const [ussdStep, setUssdStep] = useState(0);

  // Reset states on open
  useEffect(() => {
    if (isOpen) {
      setPaymentStep("input");
      setPhoneNumber("");
      setOtpCode("");
      setUssdStep(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Format amount as integer FCFA
  const formatAmount = (num: number) => {
    return num.toLocaleString("fr-FR") + " FCFA";
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Keep only numbers and limit to 10 digits (Ivorian 10-digit phone number system)
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 10) {
      setPhoneNumber(value);
    }
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 6) {
      setOtpCode(value);
    }
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 8) return;

    setPaymentStep("processing");

    // Simulate USSD/Mobile Money push notification delay steps
    setTimeout(() => {
      setUssdStep(1); // Prompt simulated push notification state
      setTimeout(() => {
        setUssdStep(2); // Accepted state
        setTimeout(() => {
          setPaymentStep("success");
        }, 1200);
      }, 2500);
    }, 1500);
  };

  const handleFinish = () => {
    onPaymentSuccess();
    onClose();
    setPaymentStep("input");
    setPhoneNumber("");
    setOtpCode("");
    setUssdStep(0);
  };

  const getOperatorDetails = (op: Operator) => {
    switch (op) {
      case "wave":
        return {
          name: "Wave Côte d'Ivoire",
          colorClass: "bg-[#1C96E7] text-white border-[#1C96E7]",
          badgeClass: "bg-[#1C96E7]/10 text-[#1C96E7] border-[#1C96E7]/25",
          accentColor: "#1C96E7",
          icon: "🌊",
          instructions: "Ouvrez votre application Wave, scannez le code ou validez directement la notification de débit qui s'affichera sur votre écran.",
        };
      case "orange":
        return {
          name: "Orange Money CI",
          colorClass: "bg-[#FF6600] text-white border-[#FF6600]",
          badgeClass: "bg-[#FF6600]/10 text-[#FF6600] border-[#FF6600]/25",
          accentColor: "#FF6600",
          icon: "🍊",
          instructions: "Veuillez composer le *144*82# sur votre mobile Orange pour générer un code d'autorisation temporaire de paiement à 4 chiffres.",
        };
      case "mtn":
        return {
          name: "MTN MoMo CI",
          colorClass: "bg-[#FFCC00] text-black border-[#FFCC00]",
          badgeClass: "bg-[#FFCC00]/10 text-[#D29E00] border-[#FFCC00]/25",
          accentColor: "#FFCC00",
          icon: "🟡",
          instructions: "Saisissez votre numéro MTN. Vous recevrez une demande de validation USSD sur votre téléphone. Composez votre code PIN MoMo secret pour accepter.",
        };
      case "moov":
        return {
          name: "Moov Money CI",
          colorClass: "bg-[#009245] text-white border-[#009245]",
          badgeClass: "bg-[#009245]/10 text-[#009245] border-[#009245]/25",
          accentColor: "#009245",
          icon: "🟢",
          instructions: "Saisissez votre numéro Moov. Validez la notification de transaction sur votre écran de mobile avec votre code PIN secret Moov Flooz.",
        };
    }
  };

  const currentOp = getOperatorDetails(operator);

  return (
    <div className="fixed inset-0 z-100 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-md rounded-3xl border border-zinc-800 bg-[#161618] shadow-2xl overflow-hidden text-zinc-100">
        
        {/* Header */}
        {paymentStep === "input" && (
          <div className="flex items-center justify-between border-b border-zinc-850 px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/25">
                <Lock className="h-4.5 w-4.5" />
              </div>
              <span className="font-bold text-sm text-white uppercase tracking-wider">Passerelle de Séquestre CI</span>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {paymentStep === "input" && (
            <form onSubmit={handlePay} className="space-y-5">
              
              {/* Transaction Summary Card */}
              <div className="rounded-2xl bg-black/45 border border-zinc-850 p-4 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Contrat d'Escrow Sécurisé</p>
                <p className="text-sm font-bold text-white">{transaction.title}</p>
                <div className="flex justify-between items-center pt-2 border-t border-zinc-800/80">
                  <span className="text-xs text-zinc-400">Montant à bloquer :</span>
                  <span className="text-lg font-mono font-bold text-amber-400">{formatAmount(transaction.amount)}</span>
                </div>
              </div>

              {/* Mobile Money Operator Selection Grid */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                  Choisir l'Opérateur Mobile Money
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setOperator("wave")}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      operator === "wave"
                        ? "bg-[#1C96E7]/10 text-white border-[#1C96E7] ring-1 ring-[#1C96E7]/30"
                        : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                    }`}
                  >
                    <span className="text-lg">🌊</span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-white">Wave</p>
                      <p className="text-[9px] text-zinc-500">1% de frais</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOperator("orange")}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      operator === "orange"
                        ? "bg-[#FF6600]/10 text-white border-[#FF6600] ring-1 ring-[#FF6600]/30"
                        : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                    }`}
                  >
                    <span className="text-lg">🍊</span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-white">Orange</p>
                      <p className="text-[9px] text-zinc-500">Code *144#</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOperator("mtn")}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      operator === "mtn"
                        ? "bg-[#FFCC00]/5 text-white border-[#FFCC00] ring-1 ring-[#FFCC00]/30"
                        : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                    }`}
                  >
                    <span className="text-lg">🟡</span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-white">MTN MoMo</p>
                      <p className="text-[9px] text-zinc-500">Push USSD</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOperator("moov")}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      operator === "moov"
                        ? "bg-[#009245]/10 text-white border-[#009245] ring-1 ring-[#009245]/30"
                        : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                    }`}
                  >
                    <span className="text-lg">🟢</span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold text-white">Moov Flooz</p>
                      <p className="text-[9px] text-zinc-500">Sécurisé</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Phone number & Payer details */}
              <div className="space-y-4 pt-2 border-t border-zinc-850">
                
                {/* Operator Custom Note box */}
                <div className={`p-3 rounded-xl border text-[11px] leading-relaxed flex items-start gap-2 ${currentOp.badgeClass}`}>
                  <Info className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Instructions {currentOp.name} :</span> {currentOp.instructions}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                    Numéro de Téléphone Mobile Money *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500 font-bold text-xs">
                      +225
                    </span>
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={handlePhoneNumberChange}
                      placeholder="Ex: 07 48 29 10 49 (10 chiffres)"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-14 pr-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                </div>

                {operator === "orange" && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                      Code d'autorisation temporaire Orange (Dial *144*82#) *
                    </label>
                    <input
                      type="text"
                      required
                      value={otpCode}
                      onChange={handleOtpChange}
                      placeholder="Ex: 4812 (Code à 4 chiffres)"
                      className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
                    Nom Complet du Payeur *
                  </label>
                  <input
                    type="text"
                    required
                    value={payerName}
                    onChange={(e) => setPayerName(e.target.value)}
                    placeholder="Ex: Coulibaly Zana Habib"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-all"
                  />
                </div>
              </div>

              {/* Secure note */}
              <div className="flex items-center gap-1.5 text-[9px] text-zinc-500 justify-center">
                <ShieldCheck className="h-4 w-4 text-emerald-500" /> Agrément séquestre légal UEMOA • TrustPay Sécurité
              </div>

              {/* Pay action */}
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-500 hover:bg-amber-400 py-3 text-sm font-bold text-black shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Payer {formatAmount(transaction.amount)} <ArrowRight className="h-4 w-4" />
              </button>

            </form>
          )}

          {/* Processing screen (High-fidelity phone push simulation) */}
          {paymentStep === "processing" && (
            <div className="py-10 flex flex-col items-center justify-center space-y-6 text-center">
              
              {ussdStep === 0 && (
                <>
                  <div className="h-16 w-16 rounded-full border-4 border-zinc-800 border-t-amber-500 animate-spin flex items-center justify-center">
                    <Smartphone className="h-6 w-6 text-zinc-500" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Initialisation de la passerelle...</h3>
                    <p className="text-xs text-zinc-400 mt-1 max-w-xs leading-normal">
                      Connexion sécurisée avec les serveurs de <strong>{currentOp.name}</strong>.
                    </p>
                  </div>
                </>
              )}

              {ussdStep === 1 && (
                <>
                  {/* Phone Mockup with notification flashing */}
                  <div className="w-56 bg-[#27272a] rounded-3xl p-3.5 border-4 border-zinc-700 shadow-2xl animate-pulse relative">
                    <div className="w-16 h-4 bg-zinc-900 rounded-full mx-auto mb-3" />
                    
                    <div className="bg-[#18181b] rounded-xl p-3 text-left space-y-2.5 border border-amber-500/30">
                      <div className="flex items-center gap-1.5 border-b border-zinc-800 pb-1">
                        <span className="text-xs">{currentOp.icon}</span>
                        <span className="text-[10px] font-bold text-zinc-300">Push {operator.toUpperCase()} Money</span>
                      </div>
                      <p className="text-[10px] font-semibold text-white leading-normal">
                        Confirmez le débit de <strong>{formatAmount(transaction.amount)}</strong> pour TrustPay sur votre mobile.
                      </p>
                      <div className="flex justify-between text-[9px] font-extrabold text-amber-400 pt-1">
                        <span>[Entrez code secret PIN]</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-bold text-amber-400 text-sm animate-pulse">Push de validation envoyé !</h3>
                    <p className="text-xs text-zinc-300 max-w-xs leading-normal">
                      Veuillez approuver la demande de transaction de <strong>{formatAmount(transaction.amount)}</strong> reçue sur votre téléphone mobile au numéro <strong>+225 {phoneNumber}</strong>.
                    </p>
                  </div>
                </>
              )}

              {ussdStep === 2 && (
                <>
                  <div className="h-14 w-14 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center border-2 border-emerald-500/30 animate-bounce">
                    ✓
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-emerald-400 text-base">Paiement autorisé !</h3>
                    <p className="text-xs text-zinc-300">
                      Les fonds ont été débités avec succès. Sécurisation de l'Escrow en cours...
                    </p>
                  </div>
                </>
              )}

            </div>
          )}

          {/* Success screen */}
          {paymentStep === "success" && (
            <div className="py-8 flex flex-col items-center justify-center space-y-5 text-center">
              <div className="h-16 w-16 rounded-full bg-amber-500/10 border-2 border-amber-500/30 text-amber-400 flex items-center justify-center animate-bounce">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-white text-lg">Séquestre Sécurisé ! 🇨🇮</h3>
                <p className="text-xs text-zinc-400 max-w-xs">
                  Le montant de <strong>{formatAmount(transaction.amount)}</strong> a été déposé de façon séquestrée sur le compte tiers de confiance TrustPay.
                </p>
              </div>
              <div className="p-3.5 bg-amber-500/5 rounded-2xl border border-amber-500/15 text-amber-400 text-xs text-left w-full leading-normal space-y-1.5">
                <p className="font-bold flex items-center gap-1.5">✓ Colis Couvert & Garanti</p>
                <p className="text-[11px] text-amber-300/85">
                  Le vendeur diakite.store@example.com est prévenu par SMS et e-mail. Il va procéder à l'expédition (Livreur moto / Yango). Les fonds resteront gelés jusqu'à votre feu vert.
                </p>
              </div>
              <button
                onClick={handleFinish}
                className="w-full rounded-xl bg-amber-500 text-black font-bold py-3 text-xs transition-all cursor-pointer shadow hover:bg-amber-400"
              >
                Fermer & Voir le Suivi de livraison
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
