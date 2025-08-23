import {create} from 'zustand';

interface CommonStore {
  showBootSplashScreen: boolean;
  setShowBootSplashScreen: (val: boolean) => void;
  syncedCart: boolean;
  setSyncedCart: (val: boolean) => void;
}

const useCommonStore = create<CommonStore>(set => ({
  showBootSplashScreen: false,
  setShowBootSplashScreen: val => set({showBootSplashScreen: val}),
  syncedCart: false,
  setSyncedCart: val => set({syncedCart: val}),
}));

export default useCommonStore;
