import {create} from 'zustand';
import {Offer} from '../interfaces';

interface OffersStore {
  premiumOffers: Offer[];
  setPremiumOffers: (offers: Offer[]) => void;
}

const useOffersStore = create<OffersStore>(set => ({
  premiumOffers: [],
  setPremiumOffers: premiumOffers => set({premiumOffers}),
}));

export default useOffersStore;
