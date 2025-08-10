import {useEffect} from 'react';
import useUserStore from '../stores/useUserStore';
import userServices from '../services/userServices';

export const useUserAddresses = () => {
  const user = useUserStore(state => state.user);
  const userAddresses = useUserStore(state => state.userAddresses);
  const alreadyFetchedAddresses = useUserStore(
    state => state.alreadyFetchedAddresses,
  );
  const setUserAddresses = useUserStore(state => state.setUserAddresses);
  const setAlreadyFetchedAddresses = useUserStore(
    state => state.setAlreadyFetchedAddresses,
  );

  useEffect(() => {
    const fetchUserAddresses = async () => {
      if (!userAddresses.length && user?.id && !alreadyFetchedAddresses) {
        try {
          const response = await userServices.getUserAddresses(user.id);
          setUserAddresses(response.addresses);
          setAlreadyFetchedAddresses(true);
        } catch (err) {
          console.log('Error while fetching', err);
        }
      }
    };
    fetchUserAddresses();
  }, [
    setUserAddresses,
    user?.id,
    userAddresses.length,
    setAlreadyFetchedAddresses,
    alreadyFetchedAddresses,
  ]);

  return userAddresses;
};
