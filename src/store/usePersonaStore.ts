import { create } from 'zustand';
import type { Persona, PersonaFormData, PersonaColor } from '@/types/persona';
import { savePersonas, loadPersonas } from '@/utils/storage';
import { initialPersonas } from '@/utils/mock';

interface PersonaState {
  personas: Persona[];
  newestId: string | null;
  addPersona: (data: PersonaFormData) => void;
  deletePersona: (id: string) => void;
  loadPersonasFromStorage: () => void;
  clearNewestId: () => void;
}

const colors: PersonaColor[] = ['purple', 'blue', 'red', 'green', 'amber'];

const getRandomColor = (): PersonaColor => {
  return colors[Math.floor(Math.random() * colors.length)];
};

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const usePersonaStore = create<PersonaState>((set, get) => ({
  personas: [],
  newestId: null,

  addPersona: (data: PersonaFormData) => {
    const newPersona: Persona = {
      id: generateId(),
      name: data.name.trim(),
      tags: data.tags,
      belief: data.belief.trim(),
      color: getRandomColor(),
      createdAt: Date.now(),
    };

    const updatedPersonas = [...get().personas, newPersona];
    set({ personas: updatedPersonas, newestId: newPersona.id });
    savePersonas(updatedPersonas);
  },

  deletePersona: (id: string) => {
    const updatedPersonas = get().personas.filter(p => p.id !== id);
    set({ personas: updatedPersonas });
    savePersonas(updatedPersonas);
  },

  loadPersonasFromStorage: () => {
    const stored = loadPersonas();
    if (stored && stored.length > 0) {
      set({ personas: stored });
    } else {
      set({ personas: initialPersonas });
      savePersonas(initialPersonas);
    }
  },

  clearNewestId: () => {
    set({ newestId: null });
  },
}));
