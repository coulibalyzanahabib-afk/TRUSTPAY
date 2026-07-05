/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum TransactionStatus {
  CREATED = "CREATED", // Created by seller, awaiting buyer payment
  PAID = "PAID",       // Funds secured in safe escrow account
  SHIPPED = "SHIPPED",   // Package shipped by seller, tracking code active
  DELIVERED = "DELIVERED", // Package delivered to buyer, awaiting verification
  COMPLETED = "COMPLETED", // Funds released from escrow to seller's payout balance
  DISPUTED = "DISPUTED",   // Dispute raised, locked in arbitration
  RESOLVED_REFUNDED = "RESOLVED_REFUNDED", // Admin refunded buyer
  RESOLVED_RELEASED = "RESOLVED_RELEASED", // Admin released funds to seller
}

export interface TimelineEvent {
  status: TransactionStatus;
  date: string;
  label: string;
  description: string;
  actor: "vendeur" | "acheteur" | "system" | "admin";
}

export interface Transaction {
  id: string; // e.g. TX-48209-A
  title: string;
  amount: number;
  category: string;
  description: string;
  sellerEmail: string;
  buyerEmail: string;
  status: TransactionStatus;
  createdAt: string;
  updatedAt: string;
  trackingNumber?: string;
  carrier?: string;
  shippingAddress?: string;
  disputeReason?: string;
  disputeDetails?: string;
  disputeDate?: string;
  disputeResolutionNote?: string;
  disputeDecision?: "refund_buyer" | "payout_seller";
  timeline: TimelineEvent[];
}

export type UserRole = "visitor" | "seller" | "buyer" | "admin";
