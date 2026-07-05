/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ShieldCheck, Bell, User, Layers, Menu, X, ArrowRight, HelpCircle } from "lucide-react";
import { UserRole } from "../types";

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  notificationCount: number;
  onClearNotifications: () => void;
  notifications: string[];
  isLightMode?: boolean;
}

export default function Navbar({
  currentRole,
  onRoleChange,
  activeTab,
  setActiveTab,
  notificationCount,
  onClearNotifications,
  notifications,
  isLightMode = false,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "bg-red-500/10 text-red-400 border border-red-500/20";
      case "seller":
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      case "buyer":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      default:
        return "bg-zinc-800 text-zinc-300 border border-zinc-700";
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "Administrateur (Arbitre)";
      case "seller":
        return "Espace Vendeur";
      case "buyer":
        return "Espace Acheteur";
      default:
        return "Mode Visiteur";
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-[#09090b]/90 backdrop-blur-md">
      {/* Dynamic Demo Banner */}
      <div className="bg-[#010101] border-b border-zinc-800/60 px-4 py-2.5 text-center text-xs font-medium text-zinc-300 shadow-inner flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4">
        <span className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-400 px-2.5 py-0.5 rounded text-[10px] border border-amber-500/25 uppercase font-bold tracking-wider animate-pulse">
          Démo TrustPay 🇨🇮 Active
        </span>
        <span className="text-zinc-400">
          Simulez le parcours d'un séquestre Mobile Money ivoirien en alternant les rôles :
        </span>
        <div className="flex flex-wrap items-center justify-center gap-1.5 mt-1 md:mt-0">
          <button
            onClick={() => { onRoleChange("visitor"); setActiveTab("landing"); }}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
              currentRole === "visitor"
                ? "bg-amber-500 text-black shadow-sm font-bold"
                : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800"
            }`}
          >
            Concept
          </button>
          <button
            onClick={() => { onRoleChange("seller"); setActiveTab("seller-dashboard"); }}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
              currentRole === "seller"
                ? "bg-amber-500 text-black shadow-sm font-bold"
                : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800"
            }`}
          >
            Vendeur
          </button>
          <button
            onClick={() => { onRoleChange("buyer"); setActiveTab("buyer-dashboard"); }}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
              currentRole === "buyer"
                ? "bg-amber-500 text-black shadow-sm font-bold"
                : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800"
            }`}
          >
            Acheteur
          </button>
          <button
            onClick={() => { onRoleChange("admin"); setActiveTab("admin-dashboard"); }}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all cursor-pointer ${
              currentRole === "admin"
                ? "bg-amber-500 text-black shadow-sm font-bold"
                : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-zinc-800"
            }`}
          >
            Admin / Litiges
          </button>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo with Diamond style */}
        <div
          onClick={() => { setActiveTab("landing"); onRoleChange("visitor"); }}
          className="flex cursor-pointer items-center gap-3"
          id="nav-logo"
        >
          <div className="w-9 h-9 bg-gradient-to-tr from-amber-500 to-amber-200 rounded-lg flex items-center justify-center shadow-md shadow-amber-500/10">
            <div className="w-4.5 h-4.5 border-2 border-black rotate-45"></div>
          </div>
          <div>
            <span className="font-sans text-lg font-bold tracking-tight text-white">
              TrustPay<span className="text-amber-500">.</span>
            </span>
            <span 
              className="ml-1.5 text-[9px] font-extrabold uppercase tracking-widest text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded"
              style={{ backgroundColor: "#0c0b09" }}
            >
              CI 🇨🇮
            </span>
          </div>
        </div>

        {/* Navigation Menus for Desktop */}
        <nav className="hidden md:flex items-center gap-1.5" id="nav-desktop-menu">
          <button
            onClick={() => { setActiveTab("landing"); onRoleChange("visitor"); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "landing"
                ? "text-amber-500 bg-white/5"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            Concept
          </button>

          <button
            onClick={() => { onRoleChange("seller"); setActiveTab("seller-dashboard"); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              currentRole === "seller" && activeTab === "seller-dashboard"
                ? "text-amber-500 bg-white/5"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            Espace Vendeur
          </button>

          <button
            onClick={() => { onRoleChange("buyer"); setActiveTab("buyer-dashboard"); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              currentRole === "buyer" && activeTab === "buyer-dashboard"
                ? "text-amber-500 bg-white/5"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            Espace Acheteur
          </button>

          <button
            onClick={() => { onRoleChange("admin"); setActiveTab("admin-dashboard"); }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              currentRole === "admin" && activeTab === "admin-dashboard"
                ? "text-amber-500 bg-white/5"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            Arbitrage Admin
          </button>
        </nav>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          {/* Active Role Indicator Card */}
          <div className="hidden lg:flex items-center gap-2 border border-zinc-800 bg-zinc-900/50 rounded-xl px-3 py-1.5 text-xs font-semibold">
            <span className="text-zinc-500">Rôle actif :</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getRoleBadgeColor(currentRole)}`}>
              {getRoleLabel(currentRole)}
            </span>
          </div>



          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl transition-all cursor-pointer"
              id="btn-notifications"
            >
              <Bell className="h-5.5 w-5.5" />
              {notificationCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-black ring-2 ring-zinc-950">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown Panel */}
            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-zinc-800 bg-[#161618] p-4 shadow-2xl ring-1 ring-white/5 z-50 animate-fade-in">
                <div className="flex items-center justify-between border-b border-zinc-850 pb-3 mb-2">
                  <span className="font-semibold text-sm text-white">Notifications Démo</span>
                  {notificationCount > 0 && (
                    <button
                      onClick={onClearNotifications}
                      className="text-xs font-medium text-amber-500 hover:text-amber-400 cursor-pointer"
                    >
                      Effacer tout
                    </button>
                  )}
                </div>
                <div className="max-h-60 overflow-y-auto space-y-2 py-1">
                  {notifications.length === 0 ? (
                    <div className="text-center py-6 text-zinc-500 text-xs">
                      Aucun événement récent. Modifiez un statut pour générer des alertes.
                    </div>
                  ) : (
                    notifications.map((notif, idx) => (
                      <div key={idx} className="flex gap-2 text-xs p-2.5 rounded-xl bg-black/40 border border-zinc-850">
                        <div className="h-2 w-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                        <span className="text-zinc-300 leading-relaxed">{notif}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Meta Trigger (For SaaS Authenticated Appearance) */}
          <div className="flex items-center gap-1 border-l border-zinc-800 pl-3">
            <div className="h-9 w-9 overflow-hidden rounded-full border border-zinc-800 bg-zinc-900 flex items-center justify-center text-zinc-300">
              <User className="h-5 w-5" />
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl md:hidden transition-all cursor-pointer"
            id="btn-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="border-t border-zinc-800 bg-[#09090b] px-4 py-3 md:hidden space-y-1">
          <button
            onClick={() => { setActiveTab("landing"); onRoleChange("visitor"); setIsMobileMenuOpen(false); }}
            className={`block w-full text-left px-3 py-2.5 rounded-xl text-base font-semibold cursor-pointer ${
              activeTab === "landing" ? "bg-white/5 text-amber-500" : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            Concept
          </button>
          <button
            onClick={() => { onRoleChange("seller"); setActiveTab("seller-dashboard"); setIsMobileMenuOpen(false); }}
            className={`block w-full text-left px-3 py-2.5 rounded-xl text-base font-semibold cursor-pointer ${
              currentRole === "seller" ? "bg-white/5 text-amber-500" : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            Espace Vendeur
          </button>
          <button
            onClick={() => { onRoleChange("buyer"); setActiveTab("buyer-dashboard"); setIsMobileMenuOpen(false); }}
            className={`block w-full text-left px-3 py-2.5 rounded-xl text-base font-semibold cursor-pointer ${
              currentRole === "buyer" ? "bg-white/5 text-amber-500" : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            Espace Acheteur
          </button>
          <button
            onClick={() => { onRoleChange("admin"); setActiveTab("admin-dashboard"); setIsMobileMenuOpen(false); }}
            className={`block w-full text-left px-3 py-2.5 rounded-xl text-base font-semibold cursor-pointer ${
              currentRole === "admin" ? "bg-white/5 text-amber-500" : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            Arbitrage Admin
          </button>

          {/* Role selector in Mobile view */}
          <div className="pt-4 border-t border-zinc-800 mt-4">
            <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 px-3">
              Changer de rôle (Simulation)
            </div>
            <div className="grid grid-cols-2 gap-2 p-1.5 bg-zinc-900 rounded-2xl border border-zinc-800">
              <button
                onClick={() => { onRoleChange("visitor"); setActiveTab("landing"); setIsMobileMenuOpen(false); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${
                  currentRole === "visitor" ? "bg-amber-500 text-black shadow-sm font-bold" : "text-zinc-400 hover:bg-white/5"
                }`}
              >
                Concept
              </button>
              <button
                onClick={() => { onRoleChange("seller"); setActiveTab("seller-dashboard"); setIsMobileMenuOpen(false); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${
                  currentRole === "seller" ? "bg-amber-500 text-black shadow-sm font-bold" : "text-zinc-400 hover:bg-white/5"
                }`}
              >
                Vendeur
              </button>
              <button
                onClick={() => { onRoleChange("buyer"); setActiveTab("buyer-dashboard"); setIsMobileMenuOpen(false); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${
                  currentRole === "buyer" ? "bg-amber-500 text-black shadow-sm font-bold" : "text-zinc-400 hover:bg-white/5"
                }`}
              >
                Acheteur
              </button>
              <button
                onClick={() => { onRoleChange("admin"); setActiveTab("admin-dashboard"); setIsMobileMenuOpen(false); }}
                className={`py-2 px-3 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${
                  currentRole === "admin" ? "bg-amber-500 text-black shadow-sm font-bold" : "text-zinc-400 hover:bg-white/5"
                }`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
