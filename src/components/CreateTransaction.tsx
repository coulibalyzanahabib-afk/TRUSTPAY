/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PlusCircle, Info, Mail, FileText, ArrowLeft, Coins } from "lucide-react";
import { Transaction, TransactionStatus } from "../types";

interface CreateTransactionProps {
  onBack: () => void;
  onSubmit: (transaction: Omit<Transaction, "id" | "status" | "createdAt" | "updatedAt" | "timeline">) => void;
}

export default function CreateTransaction({ onBack, onSubmit }: CreateTransactionProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Téléphones & Accessoires");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [description, setDescription] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount || !buyerEmail || !shippingAddress) return;

    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      onSubmit({
        title,
        amount: Math.round(parseFloat(amount)),
        category,
        description,
        sellerEmail: "vendeur.premium@example.com", // Simulated logged in seller
        buyerEmail,
        shippingAddress,
      });
      setIsSubmitting(false);
    }, 800);
  };

  const handleQuickFill = () => {
    setTitle("iPhone 15 Pro Max - 256GB Titane");
    setAmount("750000");
    setCategory("Téléphones & Accessoires");
    setBuyerEmail("coulibalyzanahabib@gmail.com");
    setShippingAddress("Appartement B12, Résidence les Alizés, Rue des Jardins, Cocody Vallon, Abidjan");
    setDescription("iPhone 15 Pro Max de couleur Titane Naturel en parfait état cosmétique et de fonctionnement. Vendu avec facture originale, boîte d'origine et câble USB-C scellé.");
  };

  const parsedAmount = amount ? Math.round(parseFloat(amount)) : 0;
  const fees = Math.round(parsedAmount * 0.01);
  const sellerReceives = parsedAmount - fees;

  const formatAmount = (val: number) => {
    return val.toLocaleString("fr-FR") + " FCFA";
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:py-12 text-zinc-100">
      {/* Back link */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-white mb-6 transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" /> Retour au Tableau de Bord
      </button>

      {/* Header and Quick demo button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-5 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Créer un contrat TrustPay 🇨🇮
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Générez un contrat d'escrow sécurisé pour rassurer votre acheteur et sécuriser vos fonds.
          </p>
        </div>
        <button
          type="button"
          onClick={handleQuickFill}
          className="inline-flex items-center justify-center rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/25 py-2 px-3.5 text-xs font-bold transition-all shrink-0 cursor-pointer shadow-sm"
        >
          ✨ Démo Remplissage Rapide
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Row 1: Item and Price */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="sm:col-span-2 space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
              Nom de l'objet ou service *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: PlayStation 5 Slim, Pagne Kita Royal, Rolex..."
              className="w-full rounded-xl border border-zinc-800 bg-[#161618] px-3.5 py-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 placeholder-zinc-600 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
              Montant (FCFA) *
            </label>
            <div className="relative">
              <input
                type="number"
                required
                min="100"
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Ex: 750000"
                className="w-full rounded-xl border border-zinc-800 bg-[#161618] px-3.5 py-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 font-mono font-bold placeholder-zinc-600 transition-all text-right pr-16"
              />
              <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-zinc-500 font-bold text-xs">
                FCFA
              </span>
            </div>
          </div>
        </div>

        {/* Row 2: Category and Buyer Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
              Catégorie de l'objet
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-[#161618] px-3.5 py-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all"
            >
              <option value="Téléphones & Accessoires">📱 Téléphones & Accessoires</option>
              <option value="Ordinateurs & Informatique">💻 Ordinateurs & Informatique</option>
              <option value="Bijoux & Montres de Luxe">⌚ Bijoux & Montres de Luxe</option>
              <option value="Consoles & Jeux Vidéo">🎮 Consoles & Jeux Vidéo</option>
              <option value="Mode & Maroquinerie de Luxe">👜 Mode & Maroquinerie de Luxe / Pagnes</option>
              <option value="Autres Services / Objets">📦 Autres Services / Objets</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
              Adresse e-mail de l'acheteur *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                required
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                placeholder="Ex: coulibalyzanahabib@gmail.com"
                className="w-full rounded-xl border border-zinc-800 bg-[#161618] pl-9.5 pr-3.5 py-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 placeholder-zinc-600 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Row 3: Shipping Address */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
            Adresse ou Lieu de Livraison (Côte d'Ivoire) *
          </label>
          <input
            type="text"
            required
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            placeholder="Ex: Cocody Rue des Jardins, Marcory Zone 4, Bouaké Quartier Kennedy..."
            className="w-full rounded-xl border border-zinc-800 bg-[#161618] px-3.5 py-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 placeholder-zinc-600 transition-all"
          />
        </div>

        {/* Row 4: Description */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">
            Description détaillée & Conditions du deal
          </label>
          <div className="relative">
            <span className="absolute top-3.5 left-3.5 text-zinc-500">
              <FileText className="h-4 w-4" />
            </span>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Indiquez l'état général de l'objet, accessoires fournis, conditions d'expédition (Livreur moto, Yango, Poste), d'éventuels défauts pour éviter les litiges au Djassa..."
              className="w-full rounded-xl border border-zinc-800 bg-[#161618] pl-9.5 pr-3.5 py-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 placeholder-zinc-600 transition-all"
            />
          </div>
        </div>

        {/* Financial Escrow Calculation card */}
        <div className="rounded-2xl border border-zinc-800 bg-black/30 p-5 space-y-3">
          <h4 className="font-bold text-xs text-zinc-300 uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <Coins className="h-4 w-4 text-amber-500" /> Détails du Séquestre Financier TrustPay
          </h4>
          <div className="space-y-2 text-sm text-zinc-400">
            <div className="flex justify-between">
              <span>Fonds déposés par l'acheteur :</span>
              <span className="font-mono font-bold text-white">{formatAmount(parsedAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="flex items-center gap-1">
                Frais de plateforme (1%) :
                <span className="group relative cursor-pointer text-zinc-500 hover:text-zinc-300">
                  <Info className="h-3 w-3" />
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1 w-48 rounded bg-zinc-950 border border-zinc-800 p-2 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity font-normal">
                    Frais de transaction mobile money et d'arbitrage sécurisé.
                  </span>
                </span>
              </span>
              <span className="font-mono text-red-400">-{formatAmount(fees)}</span>
            </div>
            <div className="border-t border-zinc-800 pt-2.5 flex justify-between font-bold text-white">
              <span>Montant reversé au vendeur à la validation :</span>
              <span className="font-mono text-amber-400 text-base">{formatAmount(sellerReceives)}</span>
            </div>
          </div>
        </div>

        {/* Information box */}
        <div className="flex items-start gap-3 rounded-xl bg-blue-500/10 p-4 border border-blue-500/20 text-xs text-blue-400 leading-relaxed">
          <Info className="h-4.5 w-4.5 shrink-0 text-blue-400" />
          <div>
            <span className="font-bold">Sécurité 100% Ivoirienne :</span> L'acheteur paye par Wave, Orange Money, MTN ou Moov. L'argent est bloqué en toute sécurité par TrustPay. Vous devez expédier ou livrer l'objet uniquement une fois le paiement séquestre validé.
          </div>
        </div>

        {/* Submit action */}
        <div className="flex items-center gap-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="w-1/3 rounded-xl border border-zinc-800 text-zinc-300 hover:bg-zinc-800 transition-all text-center cursor-pointer py-3.5 text-sm font-bold"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-2/3 rounded-xl bg-amber-500 text-black font-bold py-3.5 hover:bg-amber-400 transition-all shadow-lg text-center flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                Génération du lien en cours...
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <PlusCircle className="h-4.5 w-4.5" /> Générer le lien de paiement séquestre
              </span>
            )}
          </button>
        </div>

      </form>
    </div>
  );
}
