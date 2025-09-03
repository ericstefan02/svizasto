import {create} from 'zustand';
import {PaymentOption, User, Address} from '../interfaces';
import {createJSONStorage, persist} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserStore {
  user: User | null;
  userAddresses: Address[];
  favoriteAddress: Address | null;
  favoritePaymentMethod: PaymentOption | null;
  alreadyFetchedAddresses: boolean;
  isUserLoaded: boolean;
  setUser: (user: User) => void;
  setUserAddresses: (addresses: Address[]) => void;
  addUserAddress: (address: Address) => void;
  updateUserAddress: (addressId: number, address: Address) => void;
  deleteUserAddress: (addressId: number) => void;
  setFavoriteAddress: (address: Address) => void;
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
      updateUserAddress: (addressId, updatedAddress) =>
        set(state => ({
          userAddresses: state.userAddresses.map(address =>
            address.id === addressId
              ? {...address, ...updatedAddress}
              : address,
          ),
        })),
      deleteUserAddress: addressId =>
        set(state => ({
          userAddresses: state.userAddresses.filter(
            address => address.id !== addressId,
          ),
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
