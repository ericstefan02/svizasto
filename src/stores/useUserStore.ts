import {create} from 'zustand';
import {PaymentOption, User, UserAddress} from '../interfaces';
import {createJSONStorage, persist} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserStore {
  user: User | null;
  userAddresses: UserAddress[];
  favoriteAddress: UserAddress | null;
  favoritePaymentMethod: PaymentOption | null;
  alreadyFetchedAddresses: boolean;
  isUserLoaded: boolean;
  setUser: (user: User) => void;
  setUserAddresses: (addresses: UserAddress[]) => void;
  addUserAddress: (address: UserAddress) => void;
  setFavoriteAddress: (address: UserAddress) => void;
  setFavoritePaymentMethod: (paymentMethod: PaymentOption) => void;
  setAlreadyFetchedAddresses: (state: boolean) => void;
  resetUser: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const useUserStore = create<UserStore>()(
  persist(
    set => ({
      user: null,
      userAddresses: [],
      favoriteAddress: null,
      favoritePaymentMethod: null,
      alreadyFetchedAddresses: false,
      isUserLoaded: false,
      setUser: user => set({user}),
      setUserAddresses: userAddresses => set({userAddresses}),
      addUserAddress: userAddress =>
        set(state => ({
          userAddresses: [...state.userAddresses, userAddress],
        })),
      setFavoriteAddress: favoriteAddress => set({favoriteAddress}),
      setFavoritePaymentMethod: favoritePaymentMethod =>
        set({favoritePaymentMethod}),
      setAlreadyFetchedAddresses: fetched =>
        set({alreadyFetchedAddresses: fetched}),
      updateUser: updates =>
        set(state => ({
          user: state.user ? {...state.user, ...updates} : null,
        })),
      resetUser: () =>
        set({
          user: null,
          userAddresses: [],
          alreadyFetchedAddresses: false,
          favoriteAddress: null,
          favoritePaymentMethod: null,
        }),
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage(state) {
        if (state) {
          state.isUserLoaded = true;
        }
      },
    },
  ),
);

export default useUserStore;
