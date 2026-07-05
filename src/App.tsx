/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { UserRole, Transaction, TransactionStatus, TimelineEvent } from "./types";
import { getInitialTransactions } from "./mockData";

// Import custom components
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import SellerDashboard from "./components/SellerDashboard";
import BuyerDashboard from "./components/BuyerDashboard";
import AdminDashboard from "./components/AdminDashboard";
import CreateTransaction from "./components/CreateTransaction";
import TrackingTimeline from "./components/TrackingTimeline";
import PaymentModal from "./components/PaymentModal";

export default function App() {
  // Central State
  const [currentRole, setCurrentRole] = useState<UserRole>("visitor");
  const [activeTab, setActiveTab] = useState<string>("landing");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTxId, setSelectedTxId] = useState<string | null>(null);
  
  // Simulated notifications
  const [notifications, setNotifications] = useState<string[]>([]);
  const [notificationCount, setNotificationCount] = useState(0);

  // Payment modal triggers
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [txToPay, setTxToPay] = useState<Transaction | null>(null);

  // System theme detection
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleThemeChange = (e: MediaQueryListEvent | MediaQueryList) => {
      const isDark = e.matches;
      setIsLightMode(!isDark);
      if (isDark) {
        document.documentElement.classList.remove("light");
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
      }
    };

    handleThemeChange(mediaQuery);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleThemeChange);
    } else {
      mediaQuery.addListener(handleThemeChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleThemeChange);
      } else {
        mediaQuery.removeListener(handleThemeChange);
      }
    };
  }, []);

  // Load state from localStorage on startup
  useEffect(() => {
    const savedTx = localStorage.getItem("trustpay_transactions");
    if (savedTx) {
      try {
        setTransactions(JSON.parse(savedTx));
      } catch (e) {
        setTransactions(getInitialTransactions());
      }
    } else {
      setTransactions(getInitialTransactions());
    }

    const savedNotifs = localStorage.getItem("trustpay_notifications");
    if (savedNotifs) {
      try {
        setNotifications(JSON.parse(savedNotifs));
      } catch (e) {}
    }
  }, []);

  // Sync state to localStorage
  const saveTransactions = (updated: Transaction[]) => {
    setTransactions(updated);
    localStorage.setItem("trustpay_transactions", JSON.stringify(updated));
  };

  const addNotification = (message: string) => {
    const updatedNotifs = [message, ...notifications].slice(0, 20); // Keep last 20
    setNotifications(updatedNotifs);
    setNotificationCount(prev => prev + 1);
    localStorage.setItem("trustpay_notifications", JSON.stringify(updatedNotifs));
  };

  const clearNotifications = () => {
    setNotifications([]);
    setNotificationCount(0);
    localStorage.removeItem("trustpay_notifications");
  };

  // Switch role handler with automatic dashboard routing for extra convenience
  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === "visitor") {
      setActiveTab("landing");
    } else if (role === "seller") {
      setActiveTab("seller-dashboard");
    } else if (role === "buyer") {
      setActiveTab("buyer-dashboard");
    } else if (role === "admin") {
      setActiveTab("admin-dashboard");
    }
  };

  // Actions: CREATE TRANSACTION
  const handleCreateTransaction = (formData: Omit<Transaction, "id" | "status" | "createdAt" | "updatedAt" | "timeline">) => {
    const newTxId = `TX-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;
    
    const formattedAmount = formData.amount.toLocaleString("fr-FR") + " FCFA";
    const initialTimeline: TimelineEvent[] = [
      {
        status: TransactionStatus.CREATED,
        date: new Date().toISOString(),
        label: "Transaction Initiée",
        description: `Le vendeur ${formData.sellerEmail} a initié le contrat d'escrow pour un montant de ${formattedAmount}. En attente de dépôt Mobile Money par l'acheteur.`,
        actor: "vendeur"
      }
    ];

    const newTx: Transaction = {
      ...formData,
      id: newTxId,
      status: TransactionStatus.CREATED,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      timeline: initialTimeline,
    };

    const updated = [newTx, ...transactions];
    saveTransactions(updated);
    addNotification(`Nouveau contrat d'escrow ${newTxId} créé par le vendeur.`);
    
    // Auto redirect to tracking for newly created item
    setSelectedTxId(newTxId);
    setActiveTab("tracking-timeline");
  };

  // Actions: UPDATE STATUS (Pay, Ship, Deliver, Dispute, Complete)
  const handleUpdateStatus = (
    txId: string, 
    nextStatus: TransactionStatus, 
    details?: { trackingNumber?: string; carrier?: string; disputeReason?: string; disputeDetails?: string }
  ) => {
    const updated = transactions.map((tx) => {
      if (tx.id !== txId) return tx;

      let eventLabel = "";
      let eventDesc = "";
      let actor: "vendeur" | "acheteur" | "system" | "admin" = "system";

      const formattedAmount = tx.amount.toLocaleString("fr-FR") + " FCFA";

      switch (nextStatus) {
        case TransactionStatus.PAID:
          eventLabel = "Fonds Séquestrés 🇨🇮";
          eventDesc = `L'acheteur ${tx.buyerEmail} a validé le paiement de ${formattedAmount} via Mobile Money. L'argent est bloqué en toute sécurité par le séquestre TrustPay.`;
          actor = "acheteur";
          break;
        case TransactionStatus.SHIPPED:
          eventLabel = "Colis Expédié";
          eventDesc = `Le vendeur a confié le colis à ${details?.carrier || "notre livreur"} (Réf / Suivi : ${details?.trackingNumber}).`;
          actor = "vendeur";
          break;
        case TransactionStatus.DELIVERED:
          eventLabel = "Livreur Arrivé chez l'Acheteur";
          eventDesc = `Le livreur est sur place. L'acheteur inspecte actuellement l'objet avant la validation finale.`;
          actor = "system";
          break;
        case TransactionStatus.COMPLETED:
          eventLabel = "Fonds Libérés au Vendeur";
          eventDesc = `L'acheteur a confirmé la conformité du produit. Le séquestre TrustPay est levé et les ${formattedAmount} sont versés sur le solde Mobile Money du vendeur.`;
          actor = "acheteur";
          break;
        case TransactionStatus.DISPUTED:
          eventLabel = "Litige Ouvert";
          eventDesc = `L'acheteur a interrompu la transaction pour motif : "${details?.disputeReason || "Non conforme"}". Détails : ${details?.disputeDetails}. Les fonds restent gelés.`;
          actor = "acheteur";
          break;
      }

      const newEvent: TimelineEvent = {
        status: nextStatus,
        date: new Date().toISOString(),
        label: eventLabel,
        description: eventDesc,
        actor
      };

      return {
        ...tx,
        status: nextStatus,
        updatedAt: new Date().toISOString(),
        trackingNumber: details?.trackingNumber || tx.trackingNumber,
        carrier: details?.carrier || tx.carrier,
        disputeReason: details?.disputeReason || tx.disputeReason,
        disputeDetails: details?.disputeDetails || tx.disputeDetails,
        disputeDate: nextStatus === TransactionStatus.DISPUTED ? new Date().toISOString() : tx.disputeDate,
        timeline: [...tx.timeline, newEvent]
      };
    });

    saveTransactions(updated);
    addNotification(`Mise à jour transaction ${txId} : ${nextStatus}`);
  };

  // Actions: ADMIN DISPUTE RESOLUTION
  const handleResolveDispute = (txId: string, decision: "refund_buyer" | "payout_seller", resolutionNote: string) => {
    const updated = transactions.map((tx) => {
      if (tx.id !== txId) return tx;

      const nextStatus = decision === "refund_buyer" ? TransactionStatus.RESOLVED_REFUNDED : TransactionStatus.RESOLVED_RELEASED;
      const eventLabel = decision === "refund_buyer" ? "Litige Arbitré - Acheteur Remboursé" : "Litige Arbitré - Vendeur Payé";
      
      const formattedAmount = tx.amount.toLocaleString("fr-FR") + " FCFA";
      const eventDesc = `L'administrateur de TrustPay a tranché en faveur de l'${decision === "refund_buyer" ? "Acheteur" : "Vendeur"}. Remboursement ou versement des ${formattedAmount} ordonné. Note : "${resolutionNote}"`;

      const newEvent: TimelineEvent = {
        status: nextStatus,
        date: new Date().toISOString(),
        label: eventLabel,
        description: eventDesc,
        actor: "admin"
      };

      return {
        ...tx,
        status: nextStatus,
        disputeResolutionNote: resolutionNote,
        disputeDecision: decision,
        updatedAt: new Date().toISOString(),
        timeline: [...tx.timeline, newEvent]
      };
    });

    saveTransactions(updated);
    addNotification(`Litige ${txId} arbitré : ${decision === "refund_buyer" ? "Remboursement Acheteur" : "Versement Vendeur"}`);
  };

  // Helper trigger for pay button inside tracking view
  const triggerPaymentFlow = (tx: Transaction) => {
    setTxToPay(tx);
    setIsPaymentOpen(true);
  };

  // Clear or reset local state for testing convenience
  const handleResetDemo = () => {
    localStorage.removeItem("trustpay_transactions");
    localStorage.removeItem("trustpay_notifications");
    setTransactions(getInitialTransactions());
    setNotifications([]);
    setNotificationCount(0);
    setCurrentRole("visitor");
    setActiveTab("landing");
    setSelectedTxId(null);
  };

  const selectedTx = transactions.find(t => t.id === selectedTxId);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans selection:bg-amber-500/10 selection:text-amber-400">
      
      {/* Universal Navigation */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        notificationCount={notificationCount}
        onClearNotifications={clearNotifications}
        notifications={notifications}
        isLightMode={isLightMode}
      />

      {/* Main Dynamic Workspace Frame */}
      <main className="flex-1">
        {activeTab === "landing" && (
          <LandingPage
            onCreateTransactionClick={() => { setCurrentRole("seller"); setActiveTab("create-transaction"); }}
            onExploreBuyerClick={() => { setCurrentRole("buyer"); setActiveTab("buyer-dashboard"); }}
            onExploreAdminClick={() => { setCurrentRole("admin"); setActiveTab("admin-dashboard"); }}
          />
        )}

        {activeTab === "seller-dashboard" && (
          <SellerDashboard
            transactions={transactions}
            onSelectTransaction={(tx) => { setSelectedTxId(tx.id); setActiveTab("tracking-timeline"); }}
            onCreateNewClick={() => setActiveTab("create-transaction")}
          />
        )}

        {activeTab === "buyer-dashboard" && (
          <BuyerDashboard
            transactions={transactions}
            onSelectTransaction={(tx) => { setSelectedTxId(tx.id); setActiveTab("tracking-timeline"); }}
          />
        )}

        {activeTab === "admin-dashboard" && (
          <AdminDashboard
            transactions={transactions}
            onSelectTransaction={(tx) => { setSelectedTxId(tx.id); setActiveTab("tracking-timeline"); }}
            onResolveDispute={handleResolveDispute}
          />
        )}

        {activeTab === "create-transaction" && (
          <CreateTransaction
            onBack={() => setActiveTab("seller-dashboard")}
            onSubmit={handleCreateTransaction}
          />
        )}

        {activeTab === "tracking-timeline" && selectedTx && (
          <TrackingTimeline
            transaction={selectedTx}
            userRole={currentRole}
            onBack={() => {
              if (currentRole === "seller") setActiveTab("seller-dashboard");
              else if (currentRole === "buyer") setActiveTab("buyer-dashboard");
              else if (currentRole === "admin") setActiveTab("admin-dashboard");
              else setActiveTab("landing");
            }}
            onPayClick={triggerPaymentFlow}
            onUpdateStatus={handleUpdateStatus}
          />
        )}
      </main>

      {/* Premium Footer with Demo Controls */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 text-xs">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <p className="font-bold text-slate-200">TrustPay Escrow Services SA 🇨🇮</p>
            <p className="text-slate-500">Prototype de Pitch Innovant • Séquestre Tripartite Conforme aux Directives de la BCEAO & UEMOA</p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleResetDemo}
              className="py-2 px-4 rounded-xl border border-slate-700 hover:border-slate-500 hover:text-white transition-all font-semibold cursor-pointer text-[11px]"
            >
              🔄 Réinitialiser la Démo (Vider le cache)
            </button>
            <p className="text-slate-600">© 2026 TrustPay. Tous les droits sont réservés.</p>
          </div>
        </div>
      </footer>

      {/* Simulated secure Mobile Money checkout modal */}
      {txToPay && (
        <PaymentModal
          transaction={txToPay}
          isOpen={isPaymentOpen}
          onClose={() => { setIsPaymentOpen(false); setTxToPay(null); }}
          onPaymentSuccess={() => {
            handleUpdateStatus(txToPay.id, TransactionStatus.PAID);
            // Re-sync local view trigger
            setSelectedTxId(txToPay.id);
          }}
        />
      )}

    </div>
  );
}
