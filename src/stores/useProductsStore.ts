import {create} from 'zustand';
import {Product} from '../interfaces';

interface ProductsStore {
  trendingProducts: Product[];
  setTrendingProducts: (products: Product[]) => void;
}

const useProductsStore = create<ProductsStore>(set => ({
  trendingProducts: [],
  setTrendingProducts: trendingProducts => set({trendingProducts}),
}));

export default useProductsStore;
