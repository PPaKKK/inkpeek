import { create } from 'zustand';

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return (crypto.randomUUID as () => string)();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export interface LayerState {
  id: string;
  imageUrl: string;
  orderIndex: number;
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  opacity: number;
  // Blend If (Photoshop "Underlying Layer") — per layer
  isRealismMode: boolean;
  shadowFadeStart: number;    // A (0..255)
  shadowFadeEnd: number;      // B (>= A)
  highlightFadeStart: number; // C (>= B)
  highlightFadeEnd: number;   // D (>= C)
}

interface EditorStore {
  canvasWidth: number;
  canvasHeight: number;
  bodyImageUrl: string | null;
  depthMapUrl: string | null;
  skinMaskUrl: string | null;
  // Fixed at max values — no sliders
  depthStrength: number;
  perspectiveK: number;
  contrastBoost: number;
  layers: LayerState[];
  selectedId: string | null;

  selectLayer: (id: string | null) => void;
  addLayer: (imageUrl: string) => void;
  removeLayer: (id: string) => void;
  updateLayer: (id: string, updates: Partial<Pick<LayerState, 'x' | 'y' | 'scaleX' | 'scaleY' | 'rotation' | 'opacity'>>) => void;
  reorderLayer: (id: string, direction: 'up' | 'down') => void;
  toggleRealismMode: (id: string) => void;
  setBlendIf: (id: string, a: number, b: number, c: number, d: number) => void;
  setBodyData: (bodyImageUrl: string, depthMapUrl: string, skinMaskUrl: string, width: number, height: number) => void;
  reset: () => void;
}

export const useEditorStore = create<EditorStore>((set, get) => ({
  canvasWidth: 800,
  canvasHeight: 1000,
  bodyImageUrl: null,
  depthMapUrl: null,
  skinMaskUrl: null,
  depthStrength: 1.0,
  perspectiveK: 0.5,
  contrastBoost: 1.3,
  layers: [],
  selectedId: null,

  selectLayer: (id) => set({ selectedId: id }),

  addLayer: (imageUrl) => {
    const { layers, canvasWidth, canvasHeight } = get();
    const maxOrder = layers.reduce((m, l) => Math.max(m, l.orderIndex), -1);
    set({
      layers: [
        ...layers,
        {
          id: generateId(),
          imageUrl,
          orderIndex: maxOrder + 1,
          x: canvasWidth / 2,
          y: canvasHeight / 2,
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          opacity: 0.8,
          isRealismMode: false,
          shadowFadeStart: 0,
          shadowFadeEnd: 0,
          highlightFadeStart: 200,
          highlightFadeEnd: 255,
        },
      ],
    });
  },

  removeLayer: (id) => {
    set((s) => ({
      layers: s.layers
        .filter((l) => l.id !== id)
        .map((l, i) => ({ ...l, orderIndex: i })),
      selectedId: s.selectedId === id ? null : s.selectedId,
    }));
  },

  updateLayer: (id, updates) => {
    set((s) => ({
      layers: s.layers.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    }));
  },

  toggleRealismMode: (id) => {
    set((s) => ({
      layers: s.layers.map((l) =>
        l.id === id ? { ...l, isRealismMode: !l.isRealismMode } : l,
      ),
    }));
  },

  setBlendIf: (id, a, b, c, d) => {
    // Enforce ordering A <= B <= C <= D, each within 0..255.
    const A = Math.max(0, Math.min(255, a));
    const B = Math.max(A, Math.min(255, b));
    const C = Math.max(B, Math.min(255, c));
    const D = Math.max(C, Math.min(255, d));
    set((s) => ({
      layers: s.layers.map((l) =>
        l.id === id
          ? { ...l, shadowFadeStart: A, shadowFadeEnd: B, highlightFadeStart: C, highlightFadeEnd: D }
          : l,
      ),
    }));
  },

  reorderLayer: (id, direction) => {
    set((s) => {
      const idx = s.layers.findIndex((l) => l.id === id);
      if (idx === -1) return s;
      const next = direction === 'up' ? idx - 1 : idx + 1;
      if (next < 0 || next >= s.layers.length) return s;
      const layers = [...s.layers];
      [layers[idx], layers[next]] = [layers[next], layers[idx]];
      return { layers: layers.map((l, i) => ({ ...l, orderIndex: i })) };
    });
  },

  setBodyData: (bodyImageUrl, depthMapUrl, skinMaskUrl, width, height) => {
    set({ bodyImageUrl, depthMapUrl, skinMaskUrl, canvasWidth: width, canvasHeight: height });
  },

  reset: () => {
    set({
      bodyImageUrl: null,
      depthMapUrl: null,
      skinMaskUrl: null,
      layers: [],
      selectedId: null,
      canvasWidth: 800,
      canvasHeight: 1000,
    });
  },
}));
