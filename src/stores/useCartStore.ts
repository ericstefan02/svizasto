import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CartProduct, Product} from '../interfaces';

interface CartStore {
  products: CartProduct[];
  addProduct: (product: CartProduct) => void;
  removeProduct: (product: Product) => void;
  updateQuantity: (product: Product, quantity: number) => void;
  clearProducts: () => void;
}
//TODO: prebaciti u id svud
const useCartStore = create<CartStore>()(
  persist(
    set => ({
      products: [],
      addProduct: newProduct =>
        set(state => {
          const existingProduct = state.products.find(
            p => p.name === newProduct.name,
          );
          if (existingProduct) {
            return {
              products: state.products.map(p =>
                p.name === newProduct.name
                  ? {...p, quantity: p.quantity + newProduct.quantity}
                  : p,
              ),
            };
          }
          return {products: [...state.products, newProduct]};
        }),
      removeProduct: productToRemove =>
        set(state => ({
          products: state.products.filter(p => p.name !== productToRemove.name),
        })),
      updateQuantity: (productToUpdate, quantity) =>
        set(state => {
          if (quantity <= 0) {
            return {
              products: state.products.filter(
                p => p.name !== productToUpdate.name,
              ),
            };
          }
          return {
            products: state.products.map(p =>
              p.name === productToUpdate.name ? {...p, quantity} : p,
            ),
          };
        }),
      clearProducts: () => set({products: []}),
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export default useCartStore;
