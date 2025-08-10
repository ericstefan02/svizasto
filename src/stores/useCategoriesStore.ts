import {create} from 'zustand';
import {Category} from '../interfaces';

interface CategoryStore {
  parentCategories: Category[];
  setParentCategories: (categories: Category[]) => void;
}

const useCategoriesStore = create<CategoryStore>(set => ({
  parentCategories: [],
  setParentCategories: parentCategories => set({parentCategories}),
}));

export default useCategoriesStore;
