
export enum UserRole {
  MEMBER = 'MEMBER',
  CLEANER = 'CLEANER',
  ADMIN = 'ADMIN'
}

export enum JobStatus {
  PENDING = 'PENDING',
  QUOTED = 'QUOTED',
  ACCEPTED = 'ACCEPTED',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum PaymentStatus {
  UNPAID = 'UNPAID',
  VERIFYING = 'VERIFYING',
  PAID = 'PAID'
}

export enum MessageType {
  TEXT = 'TEXT',
  LOCATION_STATIC = 'LOCATION_STATIC',
  LOCATION_LIVE = 'LOCATION_LIVE',
  SYSTEM_EVENT = 'SYSTEM_EVENT'
}

export enum NotificationType {
  EN_ROUTE = 'EN_ROUTE',
  ARRIVED = 'ARRIVED',
  LOCATION_CHANGE = 'LOCATION_CHANGE',
  LOGISTICS_ALERT = 'LOGISTICS_ALERT',
  SYSTEM_EVENT = 'SYSTEM_EVENT'
}

export type MapProvider = 'google' | 'waze';

export interface Address {
  id?: string;
  line1: string;
  city: string;
  postalCode: string;
  wazeLink?: string;
  lat?: number;
  lng?: number;
}

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  timestamp: string;
  metadata?: any;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text?: string;
  type: MessageType;
  timestamp: string;
  locationPayload?: {
    lat: number;
    lng: number;
    addressText?: string;
  };
}

export interface InvoiceItem {
  id: string;
  description: string;
  amount: number;
}

export interface Job {
  id: string;
  customerId: string;
  customerName: string;
  cleanerId?: string;
  cleanerName?: string;
  status: JobStatus;
  paymentStatus?: PaymentStatus;
  paymentProofUrl?: string;
  scheduledAt: string;
  address: Address;
  buildingType?: string;
  serviceType: string;
  addOns?: string[];
  specialRequest?: string;
  onSiteAddOnDetail?: string;
  onSiteAddOnPrice?: number;
  price?: number;
  payout?: number;
  isAddressVisible?: boolean;
  startPhotoUrl?: string;
  endPhotoUrl?: string;
  adminLog?: string;
  isInvoiceIssued?: boolean;
  invoiceItems?: InvoiceItem[];
}

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  wazeLink?: string;
  savedAddresses?: Address[];
}
