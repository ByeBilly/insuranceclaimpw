
import { ClaimCategory } from '../types';

export interface Guide {
  id: string;
  title: string;
  desc: string;
  category: ClaimCategory;
}

export const AVAILABLE_GUIDES: Guide[] = [
  // Domestic Motor
  { id: 'dm-1', title: "Motor Accident Scene Checklist", desc: "Exactly what to record at the roadside to ensure your claim isn't disputed.", category: 'Domestic Motor' },
  { id: 'dm-2', title: "Dashcam Evidence Guide", desc: "How to export and present digital evidence to your insurer.", category: 'Domestic Motor' },
  
  // Household
  { id: 'hh-1', title: "Storm Damage Recovery Plan", desc: "Step-by-step for roof and structural damage after severe weather.", category: 'Household' },
  { id: 'hh-2', title: "Flood Mitigation Log", desc: "Document your efforts to stop further damage (required by most policies).", category: 'Household' },
  { id: 'hh-3', title: "Theft & Burglary Inventory", desc: "How to prove ownership of stolen items without original receipts.", category: 'Household' },
  
  // Commercial Motor
  { id: 'cm-1', title: "Fleet Incident Report Template", desc: "Standardized reporting for business vehicle drivers.", category: 'Commercial Motor' },
  
  // Travel
  { id: 'tr-1', title: "Medical Emergency Overseas Guide", desc: "How to handle hospital bills and direct billing with travel insurers.", category: 'Travel' },
  { id: 'tr-2', title: "Flight Cancellation Claims", desc: "Navigating the fine line between airline and insurance responsibility.", category: 'Travel' },
  
  // Fire & ISR
  { id: 'fr-1', title: "Fire Damage First Steps", desc: "Critical safety and documentation steps for total or partial loss.", category: 'Fire & ISR' },
  
  // Liability Sectors
  { id: 'pl-1', title: "Liability Incident Witness Forms", desc: "How to gather objective witness statements for third-party claims.", category: 'Public/Product Liability' },
  { id: 'el-1', title: "Workplace Injury Documentation", desc: "Ensuring compliance and coverage for employer liability claims.", category: 'Employers Liability' },
  
  // Specialized
  { id: 'mr-1', title: "Marine Hull Damage Guide", desc: "Specialized documentation for vessel and cargo incidents.", category: 'Marine' },
  { id: 'pi-1', title: "Professional Indemnity Defense", desc: "The first 24 hours after a notification of a potential claim.", category: 'Professional Indemnity' },
  { id: 'av-1', title: "Aviation Incident Reporting", desc: "Meeting regulatory and insurance requirements simultaneously.", category: 'Aviation' },
  { id: 'ctp-1', title: "CTP Personal Injury Guide", desc: "A sensitive guide to filing for injury compensation after a motor accident.", category: 'CTP Motor' }
];
