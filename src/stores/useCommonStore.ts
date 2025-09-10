import {create} from 'zustand';

interface CommonStore {
  showBootSplashScreen: boolean;
  setShowBootSplashScreen: (val: boolean) => void;
  syncedCart: boolean;
  setSyncedCart: (val: boolean) => void;
  showNetworkErrorModal: boolean;
  setShowNetworkErrorModal: (val: boolean) => void;
}

const useCommonStore = create<CommonStore>(set => ({
  showBootSplashScreen: false,
  setShowBootSplashScreen: val => set({showBootSplashScreen: val}),
  syncedCart: false,
  setSyncedCart: val => set({syncedCart: val}),
  showNetworkErrorModal: false,
  setShowNetworkErrorModal: val => set({showNetworkErrorModal: val}),
}));

export default useCommonStore;
