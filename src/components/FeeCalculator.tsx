/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Coins, HelpCircle, ArrowRight, Check, Percent } from "lucide-react";

interface FeeCalculatorProps {
  onStartContract?: () => void;
}

type Operator = "wave" | "orange" | "mtn" | "moov";
type PayerType = "buyer" | "seller" | "split";

export default function FeeCalculator({ onStartContract }: FeeCalculatorProps) {
  const [amount, setAmount] = useState<number>(150000);
  const [operator, setOperator] = useState<Operator>("wave");
  const [payer, setPayer] = useState<PayerType>("buyer");

  const operatorRates = {
    wave: 0.01,    // 1% Wave Money standard CI fee
    orange: 0.015, // 1.5% Orange Money standard
    mtn: 0.015,    // 1.5% MTN MoMo CI
    moov: 0.015,   // 1.5% Moov Money CI
  };

  const trustPayRate = 0.01; // 1% TrustPay Escrow standard fee

  // Dynamic calculations
  const parsedAmount = amount || 0;
  const operatorFee = Math.round(parsedAmount * operatorRates[operator]);
  const trustPayFee = Math.round(parsedAmount * trustPayRate);
  const totalFees = operatorFee + trustPayFee;

  let buyerPays = parsedAmount;
  let sellerReceives = parsedAmount;

  if (payer === "buyer") {
    buyerPays = parsedAmount + totalFees;
    sellerReceives = parsedAmount;
  } else if (payer === "seller") {
    buyerPays = parsedAmount;
    sellerReceives = parsedAmount - totalFees;
  } else {
    // split 50/50
    const halfFees = Math.round(totalFees / 2);
    buyerPays = parsedAmount + halfFees;
    sellerReceives = parsedAmount - halfFees;
  }

  const formatAmount = (val: number) => {
    return val.toLocaleString("fr-FR") + " FCFA";
  };

  return (
    <div className="bg-[#161618] border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden" id="fee-calculator">
      {/* Decorative radial blur */}
      <div className="absolute -top-12 -right-12 h-32 w-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
          <Coins className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white leading-snug">Calculez vos frais de séquestre en 1 clic</h3>
          <p className="text-xs text-zinc-400">Simulez le coût exact de la transaction et des transferts mobile money</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Inputs Column */}
        <div className="space-y-5">
          {/* Deal Amount input */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
              Montant du deal (FCFA)
            </label>
            <div className="relative">
              <input
                type="number"
                min="1000"
                step="1000"
                value={amount}
                onChange={(e) => setAmount(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-3.5 text-sm font-mono font-bold text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/10 transition-all text-right pr-16"
              />
              <span className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-500 font-bold text-xs">
                FCFA
              </span>
            </div>
            {/* Quick amount presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[25000, 75000, 150000, 350000, 750000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className="text-[10px] font-bold px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-850 cursor-pointer"
                >
                  {preset.toLocaleString("fr-FR")}
                </button>
              ))}
            </div>
          </div>

          {/* Operator choice */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
              Opérateur Mobile Money
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setOperator("wave")}
                className={`py-2 px-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  operator === "wave"
                    ? "bg-[#1C96E7]/10 text-white border-[#1C96E7]"
                    : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                }`}
              >
                <span className="block text-sm">🌊 Wave</span>
                <span className="text-[9px] text-zinc-500">1.0% de frais</span>
              </button>
              <button
                type="button"
                onClick={() => setOperator("orange")}
                className={`py-2 px-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  operator === "orange"
                    ? "bg-[#FF6600]/10 text-white border-[#FF6600]"
                    : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                }`}
              >
                <span className="block text-sm">🍊 Orange</span>
                <span className="text-[9px] text-zinc-500">1.5% de frais</span>
              </button>
              <button
                type="button"
                onClick={() => setOperator("mtn")}
                className={`py-2 px-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  operator === "mtn"
                    ? "bg-[#FFCC00]/5 text-[#FFCC00] border-[#FFCC00]"
                    : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                }`}
              >
                <span className="block text-sm">🟡 MTN</span>
                <span className="text-[9px] text-zinc-500">1.5% de frais</span>
              </button>
              <button
                type="button"
                onClick={() => setOperator("moov")}
                className={`py-2 px-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  operator === "moov"
                    ? "bg-[#009245]/10 text-white border-[#009245]"
                    : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                }`}
              >
                <span className="block text-sm">🟢 Moov</span>
                <span className="text-[9px] text-zinc-500">1.5% de frais</span>
              </button>
            </div>
          </div>

          {/* Payer choice */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
              Qui paye les frais ?
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPayer("buyer")}
                className={`py-2 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                  payer === "buyer"
                    ? "bg-amber-500 text-black border-amber-500"
                    : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                }`}
              >
                🛒 L'Acheteur
              </button>
              <button
                type="button"
                onClick={() => setPayer("seller")}
                className={`py-2 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                  payer === "seller"
                    ? "bg-amber-500 text-black border-amber-500"
                    : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                }`}
              >
                💼 Le Vendeur
              </button>
              <button
                type="button"
                onClick={() => setPayer("split")}
                className={`py-2 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                  payer === "split"
                    ? "bg-amber-500 text-black border-amber-500"
                    : "bg-zinc-900 text-zinc-400 border-zinc-850 hover:bg-zinc-850 hover:text-white"
                }`}
              >
                ⚖️ Moitié/Moitié
              </button>
            </div>
          </div>
        </div>

        {/* Output Column (styled as receipt paper card) */}
        <div className="bg-[#0f0f11] rounded-2xl border border-zinc-800 p-5 space-y-4">
          <div className="flex justify-between items-center pb-2.5 border-b border-zinc-800/80">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500 font-mono">Reçu de simulation</span>
            <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20 uppercase tracking-wide">
              Frais TrustPay Offerts!
            </span>
          </div>

          <div className="space-y-3.5 text-xs text-zinc-400">
            <div className="flex justify-between font-medium">
              <span>Montant Net de l'objet :</span>
              <span className="font-mono font-bold text-white">{formatAmount(parsedAmount)}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1">
                Frais de transfert {operator.toUpperCase()} :
              </span>
              <span className="font-mono text-zinc-300 font-semibold">
                {formatAmount(operatorFee)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="flex items-center gap-1">
                Frais d'Escrow TrustPay (1%) :
              </span>
              <div className="text-right">
                <span className="font-mono line-through text-zinc-600 mr-2 text-[11px]">
                  {formatAmount(trustPayFee)}
                </span>
                <span className="font-bold text-emerald-400">0 FCFA</span>
              </div>
            </div>

            <div className="border-t border-zinc-800/80 pt-3.5 space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-white">L'acheteur payera au total :</span>
                <span className="font-mono font-bold text-lg text-amber-400">
                  {formatAmount(buyerPays)}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-zinc-400">Le vendeur recevra net :</span>
                <span className="font-mono font-bold text-zinc-200">
                  {formatAmount(sellerReceives)}
                </span>
              </div>
            </div>
          </div>

          {onStartContract && (
            <button
              onClick={onStartContract}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 py-3 text-xs font-bold text-black shadow-md hover:scale-[1.01] transition-all cursor-pointer mt-2"
            >
              Créer ce contrat de séquestre
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
