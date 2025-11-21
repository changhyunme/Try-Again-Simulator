import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface MainState {
  currentScreen: 'initial' | 'main';
  setCurrentScreen: (screen: 'initial' | 'main') => void;
}

export const useMainStore = create<MainState>()(
  immer((set) => ({
    currentScreen: 'initial',
    setCurrentScreen: (screen) =>
      set((state) => {
        state.currentScreen = screen;
      }),
  }))
);
