import { create } from 'zustand';
import type { Block, Voyage, Sample, Equipment, Assessment, Report, CTDStation, EnvironmentParameter } from '@/types';
import {
  mockBlocks,
  mockVoyages,
  mockSamples,
  mockEquipment,
  mockAssessments,
  mockReports,
  mockCTDStations,
  mockEnvironmentParameters,
} from '@/data/mockData';

interface AppState {
  blocks: Block[];
  voyages: Voyage[];
  samples: Sample[];
  equipment: Equipment[];
  assessments: Assessment[];
  reports: Report[];
  ctdStations: CTDStation[];
  environmentParameters: EnvironmentParameter[];
  sidebarCollapsed: boolean;

  setSidebarCollapsed: (collapsed: boolean) => void;
  addBlock: (block: Block) => void;
  updateBlock: (id: string, updates: Partial<Block>) => void;
  addVoyage: (voyage: Voyage) => void;
  updateVoyage: (id: string, updates: Partial<Voyage>) => void;
  addSample: (sample: Sample) => void;
  updateSample: (id: string, updates: Partial<Sample>) => void;
  addEquipment: (item: Equipment) => void;
  updateEquipment: (id: string, updates: Partial<Equipment>) => void;
  addAssessment: (assessment: Assessment) => void;
  updateAssessment: (id: string, updates: Partial<Assessment>) => void;
  addReport: (report: Report) => void;
  updateReport: (id: string, updates: Partial<Report>) => void;
}

export const useStore = create<AppState>((set) => ({
  blocks: mockBlocks,
  voyages: mockVoyages,
  samples: mockSamples,
  equipment: mockEquipment,
  assessments: mockAssessments,
  reports: mockReports,
  ctdStations: mockCTDStations,
  environmentParameters: mockEnvironmentParameters,
  sidebarCollapsed: false,

  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  addBlock: (block) => set((s) => ({ blocks: [...s.blocks, block] })),
  updateBlock: (id, updates) => set((s) => ({ blocks: s.blocks.map((b) => (b.id === id ? { ...b, ...updates } : b)) })),
  addVoyage: (voyage) => set((s) => ({ voyages: [...s.voyages, voyage] })),
  updateVoyage: (id, updates) => set((s) => ({ voyages: s.voyages.map((v) => (v.id === id ? { ...v, ...updates } : v)) })),
  addSample: (sample) => set((s) => ({ samples: [...s.samples, sample] })),
  updateSample: (id, updates) => set((s) => ({ samples: s.samples.map((s2) => (s2.id === id ? { ...s2, ...updates } : s2)) })),
  addEquipment: (item) => set((s) => ({ equipment: [...s.equipment, item] })),
  updateEquipment: (id, updates) => set((s) => ({ equipment: s.equipment.map((e) => (e.id === id ? { ...e, ...updates } : e)) })),
  addAssessment: (assessment) => set((s) => ({ assessments: [...s.assessments, assessment] })),
  updateAssessment: (id, updates) => set((s) => ({ assessments: s.assessments.map((a) => (a.id === id ? { ...a, ...updates } : a)) })),
  addReport: (report) => set((s) => ({ reports: [...s.reports, report] })),
  updateReport: (id, updates) => set((s) => ({ reports: s.reports.map((r) => (r.id === id ? { ...r, ...updates } : r)) })),
}));
