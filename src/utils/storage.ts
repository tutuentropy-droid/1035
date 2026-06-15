import type { Persona } from '@/types/persona';

const STORAGE_KEY = 'subpersona-square-personas';

export const savePersonas = (personas: Persona[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(personas));
  } catch (error) {
    console.error('Failed to save personas:', error);
  }
};

export const loadPersonas = (): Persona[] | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.error('Failed to load personas:', error);
    return null;
  }
};

export const clearPersonas = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear personas:', error);
  }
};
