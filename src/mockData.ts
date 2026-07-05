/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Transaction, TransactionStatus } from "./types";

export const getInitialTransactions = (): Transaction[] => {
  return [
    {
      id: "TX-7391-OP",
      title: "PlayStation 5 Slim (Neuve scellée)",
      amount: 350000,
      category: "Consoles & Jeux Vidéo",
      description: "Console PS5 Slim 1To avec 2 manettes DualSense, état impeccable dans le carton d'origine. Acheté chez PlayCI Abidjan. Livraison sécurisée par Yango Delivery ou remise en main propre sécurisée.",
      sellerEmail: "diakite.store@example.com",
      buyerEmail: "coulibalyzanahabib@gmail.com",
      status: TransactionStatus.CREATED,
      createdAt: "2026-07-04T10:15:00Z",
      updatedAt: "2026-07-04T10:15:00Z",
      shippingAddress: "Villa 24, Cité des Arts, Cocody, Abidjan, Côte d'Ivoire",
      timeline: [
        {
          status: TransactionStatus.CREATED,
          date: "2026-07-04T10:15:00Z",
          label: "Transaction Initiée",
          description: "Le vendeur diakite.store@example.com a créé la transaction. En attente de paiement sécurisé via Wave, Orange Money, MTN ou Moov par l'acheteur.",
          actor: "vendeur"
        }
      ]
    },
    {
      id: "TX-4820-MA",
      title: "iPhone 15 Pro Max - 256GB Titane Naturel",
      amount: 750000,
      category: "Téléphones & Accessoires",
      description: "Vendu avec facture originale, batterie à 98% de santé. Pochette de protection antichoc offerte. Expédition sécurisée par Jumia Express.",
      sellerEmail: "vendeur.premium@example.com",
      buyerEmail: "koffi.jean@example.com",
      status: TransactionStatus.PAID,
      createdAt: "2026-07-03T14:30:00Z",
      updatedAt: "2026-07-03T15:10:00Z",
      shippingAddress: "Appartement 4B, Résidence les Oliviers, Marcory Zone 4, Abidjan, Côte d'Ivoire",
      timeline: [
        {
          status: TransactionStatus.CREATED,
          date: "2026-07-03T14:30:00Z",
          label: "Transaction Initiée",
          description: "La transaction a été créée par le vendeur.",
          actor: "vendeur"
        },
        {
          status: TransactionStatus.PAID,
          date: "2026-07-03T15:10:00Z",
          label: "Fonds Sécurisés sur l'Escrow",
          description: "L'acheteur koffi.jean@example.com a payé 750 000 FCFA via Wave Mobile Money. Les fonds sont séquestrés en toute sécurité sur le compte tiers de confiance TrustPay. Le vendeur peut procéder à l'expédition du colis.",
          actor: "acheteur"
        }
      ]
    },
    {
      id: "TX-9912-XF",
      title: "MacBook Pro M3 Max - 36GB - 1TB SSD",
      amount: 2300000,
      category: "Ordinateurs & Informatique",
      description: "MacBook Pro 16 pouces ultra puissant de dernière génération. Idéal pour développeurs ou monteurs vidéo à Abidjan. Carton scellé sous plastique.",
      sellerEmail: "sylla.tech@example.com",
      buyerEmail: "creative.studio.abidjan@example.com",
      status: TransactionStatus.DISPUTED,
      createdAt: "2026-06-28T09:00:00Z",
      updatedAt: "2026-07-01T16:45:00Z",
      shippingAddress: "Immeuble Signal, Boulevard de la Paix, Plateau, Abidjan, Côte d'Ivoire",
      trackingNumber: "CI-84920491-YANGO",
      carrier: "Yango Delivery (Moto)",
      disputeReason: "Objet non conforme ou endommagé",
      disputeDetails: "Le colis est arrivé avec le carton externe déchiré. À l'ouverture, l'écran du MacBook Pro présente une grosse fissure sur le côté gauche. Le vendeur insiste sur le fait qu'il était scellé, mais le livreur Yango a reconnu un choc durant le transport sur le Boulevard Giscard d'Estaing.",
      disputeDate: "2026-07-01T16:45:00Z",
      timeline: [
        {
          status: TransactionStatus.CREATED,
          date: "2026-06-28T09:00:00Z",
          label: "Transaction Initiée",
          description: "La transaction de 2 300 000 FCFA a été initialisée.",
          actor: "vendeur"
        },
        {
          status: TransactionStatus.PAID,
          date: "2026-06-28T11:20:00Z",
          label: "Paiement Séquestré",
          description: "Fonds de 2 300 000 FCFA déposés par Orange Money sur le compte de séquestre TrustPay.",
          actor: "acheteur"
        },
        {
          status: TransactionStatus.SHIPPED,
          date: "2026-06-29T10:05:00Z",
          label: "Colis Expédié",
          description: "Le vendeur a confié le colis au livreur de Yango Delivery (Suivi: CI-84920491-YANGO).",
          actor: "vendeur"
        },
        {
          status: TransactionStatus.DELIVERED,
          date: "2026-07-01T14:15:00Z",
          label: "Colis Distribué",
          description: "Le livreur Yango a marqué le colis comme remis en main propre au Plateau.",
          actor: "system"
        },
        {
          status: TransactionStatus.DISPUTED,
          date: "2026-07-01T16:45:00Z",
          label: "Litige Ouvert",
          description: "L'acheteur creative.studio.abidjan@example.com a ouvert un litige pour 'Objet endommagé'. Les fonds restent bloqués de manière sécurisée en attente d'arbitrage par l'administrateur TrustPay.",
          actor: "acheteur"
        }
      ]
    },
    {
      id: "TX-1049-OM",
      title: "Pagne de Luxe Kita / Kenté de Collection",
      amount: 450000,
      category: "Mode & Maroquinerie de Luxe",
      description: "Pagne traditionnel Kita tissé à la main, modèle royal de très haute qualité, 6 pièces. Idéal pour grandes cérémonies, mariages coutumiers ou dot.",
      sellerEmail: "kita.prestige@example.com",
      buyerEmail: "yapi.marie@example.com",
      status: TransactionStatus.COMPLETED,
      createdAt: "2026-06-20T11:00:00Z",
      updatedAt: "2026-06-24T18:10:00Z",
      shippingAddress: "Quartier Millionnaire, face Grande Mosquée, Yamoussoukro, Côte d'Ivoire",
      trackingNumber: "CI-POSTE-38291",
      carrier: "Poste de Côte d'Ivoire",
      timeline: [
        {
          status: TransactionStatus.CREATED,
          date: "2026-06-20T11:00:00Z",
          label: "Transaction Initiée",
          description: "Le pagne Kita de luxe a été enregistré pour un montant de 450 000 FCFA.",
          actor: "vendeur"
        },
        {
          status: TransactionStatus.PAID,
          date: "2026-06-20T15:30:00Z",
          label: "Paiement Séquestré",
          description: "Les 450 000 FCFA sont sécurisés par MTN Mobile Money sur le compte tiers de confiance TrustPay.",
          actor: "acheteur"
        },
        {
          status: TransactionStatus.SHIPPED,
          date: "2026-06-21T09:45:00Z",
          label: "Colis Expédié",
          description: "Colis expédié via la Poste de Côte d'Ivoire (ColiPoste) avec assurance intégrée.",
          actor: "vendeur"
        },
        {
          status: TransactionStatus.DELIVERED,
          date: "2026-06-23T11:00:00Z",
          label: "Colis Reçu",
          description: "L'acheteur a retiré le colis au bureau de poste de Yamoussoukro.",
          actor: "system"
        },
        {
          status: TransactionStatus.COMPLETED,
          date: "2026-06-24T18:10:00Z",
          label: "Fonds Libérés au Vendeur",
          description: "L'acheteur a validé la conformité du pagne Kita. Les 450 000 FCFA ont été débloqués et transférés vers le solde du vendeur.",
          actor: "acheteur"
        }
      ]
    }
  ];
};
