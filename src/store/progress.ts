import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language } from '@/types';

export type ProblemStatus = 'todo' | 'attempted' | 'solved';

export interface ProblemRecord {
  status: ProblemStatus;
  notes: string;
  /** Editor contents kept separately per language. */
  solutions?: Partial<Record<Language, string>>;
  updatedAt: number;
}

const empty: ProblemRecord = { status: 'todo', notes: '', updatedAt: 0 };

interface ProgressState {
  records: Record<string, ProblemRecord>;
  /** Globally selected editor language, remembered across problems. */
  language: Language;
  setLanguage: (language: Language) => void;
  get: (id: string) => ProblemRecord;
  setNotes: (id: string, notes: string) => void;
  setCode: (id: string, language: Language, code: string) => void;
  markAttempted: (id: string) => void;
  markSolved: (id: string) => void;
  resetProblem: (id: string) => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, getState) => ({
      records: {},
      language: 'javascript',
      setLanguage: (language) => set({ language }),
      get: (id) => getState().records[id] ?? empty,
      setNotes: (id, notes) =>
        set((s) => ({
          records: {
            ...s.records,
            [id]: { ...empty, ...s.records[id], notes, updatedAt: Date.now() },
          },
        })),
      setCode: (id, language, code) =>
        set((s) => {
          const prev = s.records[id] ?? empty;
          return {
            records: {
              ...s.records,
              [id]: {
                ...empty,
                ...prev,
                solutions: { ...prev.solutions, [language]: code },
                updatedAt: Date.now(),
              },
            },
          };
        }),
      markAttempted: (id) =>
        set((s) => {
          const prev = s.records[id] ?? empty;
          if (prev.status === 'solved') return s;
          return {
            records: {
              ...s.records,
              [id]: { ...prev, status: 'attempted', updatedAt: Date.now() },
            },
          };
        }),
      markSolved: (id) =>
        set((s) => ({
          records: {
            ...s.records,
            [id]: { ...empty, ...s.records[id], status: 'solved', updatedAt: Date.now() },
          },
        })),
      resetProblem: (id) =>
        set((s) => {
          const next = { ...s.records };
          delete next[id];
          return { records: next };
        }),
    }),
    { name: 'dsa-progress' },
  ),
);
