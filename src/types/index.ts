export interface Block {
  id: string;
  name: string;
  code: string;
  status: 'planned' | 'surveying' | 'sampled' | 'evaluated' | 'completed';
  area: number;
  areaUnit: string;
  coordinates: { lat: number; lng: number }[];
  waterDepth: { min: number; max: number; unit: string };
  region: string;
  responsiblePerson: string;
  createdAt: string;
  updatedAt: string;
  relatedVoyages: string[];
  sampleCount: number;
  resourceEstimate?: string;
}

export interface VoyageTask {
  id: string;
  name: string;
  type: 'sampling' | 'survey' | 'ctd' | 'rov' | 'environment';
  status: 'pending' | 'in_progress' | 'completed';
  assignee: string;
}

export interface VoyageLog {
  id: string;
  timestamp: string;
  type: 'departure' | 'arrival' | 'sampling' | 'measurement' | 'equipment' | 'weather' | 'other';
  content: string;
  author: string;
}

export interface Voyage {
  id: string;
  code: string;
  name: string;
  blockId: string;
  status: 'planned' | 'ongoing' | 'completed' | 'cancelled';
  startDate: string;
  endDate: string;
  vessel: string;
  captain: string;
  crew: string[];
  tasks: VoyageTask[];
  logs: VoyageLog[];
  equipment: string[];
}

export interface SampleAnalysis {
  id: string;
  sampleId: string;
  mineralComposition: { name: string; percentage: number }[];
  elementContent: { element: string; value: number; unit: string }[];
  physicalProperties: { property: string; value: number; unit: string }[];
  analyzedAt: string;
  analyst: string;
}

export interface Sample {
  id: string;
  code: string;
  type: 'polymetallic_nodule' | 'sulfide' | 'cobalt_crust' | 'sediment';
  blockId: string;
  voyageId: string;
  location: { lat: number; lng: number; depth: number };
  samplingDate: string;
  samplingMethod: string;
  weight: number;
  weightUnit: string;
  description: string;
  analysis?: SampleAnalysis;
}

export interface MaintenanceRecord {
  id: string;
  date: string;
  type: 'routine' | 'repair' | 'calibration';
  content: string;
  technician: string;
  cost: number;
}

export interface Equipment {
  id: string;
  code: string;
  name: string;
  type: 'rov' | 'ctd' | 'grab' | 'corer' | 'multi_beam' | 'side_scan' | 'other';
  status: 'online' | 'offline' | 'maintenance' | 'deployed';
  currentVoyage?: string;
  specifications: Record<string, string>;
  lastMaintenance: string;
  nextMaintenance: string;
  maintenanceRecords: MaintenanceRecord[];
}

export interface Assessment {
  id: string;
  code: string;
  blockId: string;
  method: 'volumetric' | 'geostatistical' | 'analogue';
  status: 'draft' | 'reviewing' | 'approved';
  parameters: Record<string, number>;
  result: {
    totalResource: number;
    unit: string;
    confidence: 'low' | 'medium' | 'high';
    confidenceInterval: { lower: number; upper: number };
    grade: number;
    gradeUnit: string;
  };
  assessedAt: string;
  assessor: string;
}

export interface Report {
  id: string;
  title: string;
  type: 'exploration' | 'voyage' | 'environmental' | 'resource';
  status: 'draft' | 'generating' | 'completed';
  relatedBlockId?: string;
  relatedVoyageId?: string;
  relatedAssessmentId?: string;
  createdAt: string;
  author: string;
  summary: string;
}

export interface CTDStation {
  id: string;
  code: string;
  voyageId: string;
  location: { lat: number; lng: number };
  castDate: string;
  maxDepth: number;
  data: {
    depth: number;
    temperature: number;
    salinity: number;
    pressure: number;
    conductivity: number;
  }[];
}

export interface EnvironmentParameter {
  id: string;
  name: string;
  unit: string;
  value: number;
  threshold: number;
  status: 'normal' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  history: { date: string; value: number }[];
}

export type BlockStatus = Block['status'];
export type VoyageStatus = Voyage['status'];
export type SampleType = Sample['type'];
export type EquipmentType = Equipment['type'];
export type EquipmentStatus = Equipment['status'];
