/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, ArrowRight, Lock, Eye, CheckCircle2, AlertTriangle, ChevronRight } from "lucide-react";
import FeeCalculator from "./FeeCalculator";

interface LandingPageProps {
  onCreateTransactionClick: () => void;
  onExploreBuyerClick: () => void;
  onExploreAdminClick: () => void;
}

export default function LandingPage({
  onCreateTransactionClick,
  onExploreBuyerClick,
  onExploreAdminClick,
}: LandingPageProps) {
  return (
    <div className="bg-[#09090b] min-h-screen text-zinc-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-32">
        {/* Amber Ambient Radial Gradient */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,rgba(245,158,11,0.08),#09090b)]" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-400 border border-amber-500/25">
                <ShieldCheck className="h-4 w-4 text-amber-500" />
                Solution d'Escrow & Séquestre 100% Ivoirienne
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                Sécurisez vos deals au <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-200">
                  Djassa sans aucun risque
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
                TrustPay protège chaque franc de vos ventes et achats de valeur en Côte d'Ivoire (téléphones, ordinateurs, pagnes Kita, friperie de luxe, consoles). L'argent est bloqué en sécurité, puis libéré au vendeur uniquement après réception et validation finale par l'acheteur.
              </p>

              {/* Mobile Money visual integration badges */}
              <div className="flex flex-wrap items-center gap-3.5 py-2">
                <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider block w-full mb-1">Moyens de paiement supportés :</span>
                <span className="bg-[#1C96E7]/10 text-[#1C96E7] px-3 py-1.5 rounded-xl text-xs font-extrabold border border-[#1C96E7]/20 flex items-center gap-1">
                  🌊 Wave Money
                </span>
                <span className="bg-[#FF6600]/10 text-[#FF6600] px-3 py-1.5 rounded-xl text-xs font-extrabold border border-[#FF6600]/20 flex items-center gap-1">
                  🍊 Orange Money
                </span>
                <span className="bg-[#FFCC00]/10 text-[#D29E00] px-3 py-1.5 rounded-xl text-xs font-extrabold border border-[#FFCC00]/20 flex items-center gap-1">
                  🟡 MTN MoMo
                </span>
                <span className="bg-[#009245]/10 text-[#009245] px-3 py-1.5 rounded-xl text-xs font-extrabold border border-[#009245]/20 flex items-center gap-1">
                  🟢 Moov Money
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-4">
                <button
                  onClick={onCreateTransactionClick}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-black shadow-xl hover:bg-amber-400 hover:scale-[1.01] transition-all cursor-pointer group"
                >
                  Démarre l'Espace Vendeur
                  <ArrowRight className="h-4 w-4 text-black group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={onExploreBuyerClick}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 px-6 py-3.5 text-sm font-bold text-zinc-200 shadow-sm hover:bg-zinc-800 hover:text-white transition-all cursor-pointer"
                >
                  Accéder à l'Espace Acheteur
                </button>
              </div>

              {/* Security badges */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-zinc-800/80 max-w-xl">
                <div>
                  <p className="text-2xl font-bold text-white">100%</p>
                  <p className="text-xs font-semibold text-zinc-500">Paiements Sécurisés</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">&lt; 2h</p>
                  <p className="text-xs font-semibold text-zinc-500">Arbitrage Local (Abidjan)</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">0 FCFA</p>
                  <p className="text-xs font-semibold text-zinc-500">Pertes sur transactions</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Mockup Container */}
            <div className="lg:col-span-5 mt-12 lg:mt-0">
              <div className="relative mx-auto max-w-md rounded-3xl border border-zinc-800 bg-[#161618] p-6 shadow-2xl shadow-black/80">
                <div className="absolute top-3 right-4 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/25">
                    Séquestre Actif 🇨🇮
                  </span>
                </div>
                
                <h3 className="font-bold text-white text-md mb-1 flex items-center gap-2">
                  <Lock className="h-4 w-4 text-amber-500" />
                  Statut de la transaction
                </h3>
                <p className="text-xs text-zinc-500 mb-4">ID: TX-7391-OP • PlayStation 5 Slim</p>

                {/* Simulated Steps widget */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs border border-amber-500/30">
                      ✓
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-200">Transaction Initialisée (350 000 FCFA)</p>
                      <p className="text-[10px] text-zinc-500">Créée par le vendeur diakite.store@example.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-black font-bold text-xs ring-4 ring-amber-500/20">
                      2
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Attente de Dépôt de l'Acheteur</p>
                      <p className="text-[10px] text-zinc-500">Vos fonds sont protégés par la garantie légale TrustPay</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 opacity-45">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-zinc-500 font-bold text-xs">
                      3
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-400">Expédition (Livreur Moto / Yango)</p>
                      <p className="text-[10px] text-zinc-500">Le vendeur expédie avec assurance d'indemnisation</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-black/40 rounded-xl border border-zinc-800/80 space-y-1.5 mb-5">
                  <div className="flex justify-between text-xs font-medium text-zinc-400">
                    <span>Montant de l'objet :</span>
                    <span className="font-bold text-white">350 000 FCFA</span>
                  </div>
                  <div className="flex justify-between text-xs font-medium text-zinc-400">
                    <span>Frais de protection TrustPay :</span>
                    <span className="text-amber-400 font-bold">Gratuit (Lancement 🇨🇮)</span>
                  </div>
                  <div className="border-t border-zinc-800 pt-1.5 flex justify-between text-xs font-bold text-white">
                    <span>Total Séquestre :</span>
                    <span className="text-amber-400">350 000 FCFA</span>
                  </div>
                </div>

                <button
                  onClick={onExploreBuyerClick}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-3 text-xs font-bold text-black shadow-md hover:bg-amber-400 transition-all cursor-pointer"
                >
                  Payer en mode Simulation <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Interactive Fee Calculator Section */}
      <section className="py-12 sm:py-16 bg-[#09090b]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FeeCalculator onStartContract={onCreateTransactionClick} />
        </div>
      </section>

      {/* Concept Steps Explanation */}
      <section className="bg-[#0c0c0e] py-16 sm:py-24 border-y border-zinc-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Comment fonctionne TrustPay ?
            </h2>
            <p className="text-zinc-400 text-md">
              Un parcours tripartite ultra-sécurisé adapté aux habitudes ivoiriennes pour éradiquer les arnaques de paiement par mobile money et les faux livreurs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {/* Step 1 */}
            <div className="relative p-6 bg-[#161618] rounded-2xl border border-zinc-800/80 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-white text-lg">1. L'Acheteur bloque l'argent</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Après accord avec le vendeur, l'acheteur dépose les fonds par Wave, Orange Money ou MTN. L'argent est bloqué en sécurité sur le compte séquestre. Le vendeur est notifié immédiatement.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 bg-[#161618] rounded-2xl border border-zinc-800/80 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-white text-lg">2. Expédition par Livreur ou Yango</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Le vendeur expédie le colis via un service de livraison (Yango, Jumia, livreur moto indépendant). Le numéro de suivi ou le contact du livreur est enregistré dans l'application.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 bg-[#161618] rounded-2xl border border-zinc-800/80 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-white text-lg">3. Réception, Validation & Libération</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                L'acheteur inspecte l'objet. Si tout est conforme, il clique sur "Libérer les fonds" pour payer instantanément le vendeur. En cas d'arnaque ou d'objet non conforme, il ouvre un litige.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Litigations and Guarantee Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
            
            {/* Dispute Image Mockup */}
            <div className="lg:col-span-5 order-last lg:order-first mt-12 lg:mt-0">
              <div className="rounded-2xl border border-red-500/20 bg-red-950/15 p-6 space-y-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-2.5 py-0.5 text-xs font-bold text-red-400 border border-red-500/20">
                  <AlertTriangle className="h-3.5 w-3.5" /> Centre d'Arbitrage CI 🇨🇮
                </div>
                
                <h4 className="font-bold text-white text-md">Litige actif : TX-9912-XF</h4>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  L'acheteur a ouvert un litige pour un <strong>"MacBook Pro M3 Max"</strong> à la suite d'un colis livré endommagé à Abidjan. Les fonds de 2 300 000 FCFA sont en sécurité sous séquestre d'arbitrage.
                </p>

                <div className="border-t border-red-900/30 pt-3 space-y-2">
                  <p className="text-xs font-semibold text-zinc-400">Options de résolution d'arbitrage admin :</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={onExploreAdminClick}
                      className="py-2 px-3 rounded-xl text-[11px] font-bold bg-zinc-900 text-zinc-200 border border-zinc-850 hover:bg-zinc-800 transition-all text-center cursor-pointer"
                    >
                      Étudier les preuves
                    </button>
                    <button
                      onClick={onExploreAdminClick}
                      className="py-2 px-3 rounded-xl text-[11px] font-bold bg-red-500 text-white hover:bg-red-600 transition-all text-center cursor-pointer"
                    >
                      Rembourser / Verser
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Content text */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Un système d'arbitrage ivoirien juste et transparent
              </h2>
              <p className="text-zinc-400 leading-relaxed">
                Parce qu'au Djassa un imprévu peut arriver (livreur malhonnête, casse durant le transport, produit non conforme ou contrefaçon), TrustPay intègre un protocole de litige structuré. Les fonds ne quittent jamais l'escrow tant qu'une solution n'est pas validée ou tranchée par nos administrateurs locaux à Abidjan.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 text-xs font-bold border border-amber-500/25">✓</div>
                  <span className="text-xs font-semibold text-zinc-300">Gèle instantané des fonds Wave, Orange ou MTN Mobile Money</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 text-xs font-bold border border-amber-500/25">✓</div>
                  <span className="text-xs font-semibold text-zinc-300">Envoi de captures d'écran, photos et preuve de livraison</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 text-xs font-bold border border-amber-500/25">✓</div>
                  <span className="text-xs font-semibold text-zinc-300">Remboursement direct sur votre numéro de téléphone</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onExploreAdminClick}
                  className="inline-flex items-center gap-2 font-bold text-sm text-amber-400 hover:text-amber-300 transition-colors cursor-pointer group"
                >
                  Découvrir la console d'administration
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Pitch CTA banner */}
      <section className="bg-[#010101] border-t border-zinc-800 text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">Sécurisez votre premier deal dès aujourd'hui !</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Ce prototype dynamique illustre un parcours transactionnel parfait avec synchronisation automatique d'état pour simuler à 100% une architecture de production ivoirienne.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onCreateTransactionClick}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl shadow-lg transition-all text-sm cursor-pointer"
            >
              Créer un contrat de vente (Vendeur)
            </button>
            <button
              onClick={onExploreBuyerClick}
              className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-bold rounded-xl transition-all text-sm cursor-pointer"
            >
              Simuler le Paiement (Acheteur)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
