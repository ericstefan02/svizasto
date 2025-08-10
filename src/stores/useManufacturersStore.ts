import {create} from 'zustand';
import {Manufacturer} from '../interfaces';

interface ManufacturersStore {
  premiumManufacturers: Manufacturer[];
  setPremiumManufacturers: (manufacturers: Manufacturer[]) => void;
}

const useManufacturersStore = create<ManufacturersStore>(set => ({
  premiumManufacturers: [],
  setPremiumManufacturers: premiumManufacturers => set({premiumManufacturers}),
}));

export default useManufacturersStore;
