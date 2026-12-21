// PROJECT PHOENIX ERP — Master Institutional Type System

import { EngineeringDivision } from './auth';

export type ErpModuleId = 
  | 'overview'
  | 'status'
  | 'notifications'
  | 'office-bearers'
  | 'appointments'
  | 'tenure'
  | 'hierarchy'
  | 'audit'
  | 'projects'
  | 'divisions'
  | 'competitions'
  | 'events'
  | 'tasks'
  | 'timeline'
  | 'roadmap'
  | 'finances'
  | 'ledger'
  | 'budgets'
  | 'inventory'
  | 'partnerships'
  | 'profile'
  | 'people'
  | 'recruitment'
  | 'clearances'
  | 'grievance'
  | 'documents'
  | 'permissions'
  | 'reports'
  | 'access'
  | 'connected-accounts'
  | 'publish-sync'
  // Legacy aliases
  | 'org'
  | 'finance'
  | 'communication';

export type AssetCategory = 
  | 'HEAVY_MACHINERY' 
  | 'RAPID_PROTOTYPING' 
  | 'TEST_MEASUREMENT' 
  | 'HAND_TOOLS' 
  | 'AVIONICS_SENSORS' 
  | 'POWERTRAIN_MOTORS' 
  | 'RAW_MATERIALS_STOCK' 
  | 'SAFETY_PPE';

export type AssetStatus = 
  | 'AVAILABLE' 
  | 'IN_USE' 
  | 'RESERVED' 
  | 'UNDER_MAINTENANCE' 
  | 'DAMAGED' 
  | 'CALIBRATION_DUE';

export interface InventoryAsset {
  id: string; // e.g. "AST-CNC-001"
  assetCode: string;
  name: string;
  category: AssetCategory;
  model: string;
  serialNumber?: string;
  location: string; // e.g. "Advanced Machining Bay 1", "Avionics Cleanroom"
  status: AssetStatus;
  acquisitionCost: number;
  purchasedDate: string;
  vendorName: string;
  calibrationExpiry?: string;
  assignedProjectId?: string;
  assignedProjectTitle?: string;
  assignedUserId?: string;
  assignedUserName?: string;
  notes?: string;
}

export interface AssetCheckoutLog {
  id: string; // e.g. "CHK-2026-081"
  assetId: string;
  assetCode: string;
  assetName: string;
  borrowerUserId: string;
  borrowerName: string;
  borrowerRollNo: string;
  borrowerDivision: EngineeringDivision | 'General';
  purpose: string;
  issuedDate: string;
  expectedReturnDate: string;
  actualReturnDate?: string;
  status: 'ACTIVE_BORROWED' | 'RETURNED_INSPECTED' | 'OVERDUE' | 'DAMAGED_RETURN';
  approvedBy: string; // Office bearer or Faculty
  conditionNotes?: string;
}

export type ErpEventCategory = 
  | 'NATIONAL_COMPETITION' 
  | 'TECHNICAL_WORKSHOP' 
  | 'ENGINEERING_SEMINAR' 
  | 'ROBOTICS_BOOTCAMP' 
  | 'GENERAL_BODY_MEETING' 
  | 'DESIGN_DEFENSE';

export interface ErpEvent {
  id: string; // e.g. "EVT-2026-01"
  eventCode: string;
  title: string;
  category: ErpEventCategory;
  division?: EngineeringDivision | 'All';
  venue: string;
  startDate: string;
  endDate: string;
  facultyMentor: string;
  studentLead: string;
  budgetAllocated: number;
  budgetSpent: number;
  capacity: number;
  registeredCount: number;
  status: 'SCHEDULED' | 'ONGOING' | 'CONCLUDED' | 'POSTPONED';
  description: string;
  prerequisites?: string[];
  bannerUrl?: string;
}

export interface EventRegistration {
  id: string; // e.g. "REG-2026-101"
  eventId: string;
  eventTitle: string;
  participantName: string;
  participantEmail: string;
  participantRollNo: string;
  department: string;
  registrationDate: string;
  feeAmount: number;
  feeStatus: 'PAID' | 'EXEMPTED' | 'PENDING';
  paymentRefId?: string;
  attendanceStatus: 'REGISTERED' | 'ATTENDED' | 'ABSENT';
  certificateId?: string;
}

export interface ProjectBomItem {
  id: string; // e.g. "BOM-UAV-01"
  projectId: string;
  projectTitle: string;
  division: EngineeringDivision;
  subsystem: string;
  componentName: string;
  specification: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
  vendor: string;
  leadTimeWeeks: number;
  status: 'ESTIMATED' | 'QUOTATION_VERIFIED' | 'PROCUREMENT_APPROVED' | 'DISBURSED' | 'RECEIVED_INSTALLED';
  relatedVoucherId?: string;
}

export interface ErpNotification {
  id: string;
  recipientUserId: string;
  title: string;
  message: string;
  category: 'TASK' | 'APPROVAL' | 'FINANCE' | 'INVENTORY' | 'EVENT' | 'SECURITY';
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
}
