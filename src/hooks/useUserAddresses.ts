import {useEffect, useState} from 'react';
import useUserStore from '../stores/useUserStore';
import addressServices from '../services/addressServices';
import useOrganizationsStore from '../stores/useOrganizationsStore';

export const useUserAddresses = (
  includeOrganizationAddresses: boolean = false,
) => {
  const user = useUserStore(state => state.user);
  const userAddresses = useUserStore(state => state.userAddresses);
  const alreadyFetchedAddresses = useUserStore(
    state => state.alreadyFetchedAddresses,
  );
  const setUserAddresses = useUserStore(state => state.setUserAddresses);
  const setAlreadyFetchedAddresses = useUserStore(
    state => state.setAlreadyFetchedAddresses,
  );

  const organizationAddresses = useOrganizationsStore(
    state => state.organizationAddresses,
  );
  const alreadyFetchedOrganizationAddresses = useOrganizationsStore(
    state => state.alreadyFetchedOrganizationAddresses,
  );
  const setOrganizationAddresses = useOrganizationsStore(
    state => state.setOrganizationAddresses,
  );
  const setAlreadyFetchedOrganizationAddresses = useOrganizationsStore(
    state => state.setAlreadyFetchedOrganizationAddresses,
  );

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    const fetchAddresses = async () => {
      setIsLoading(true);
      setError(null);
      const promises = [];

      if (user?.id && !alreadyFetchedAddresses) {
        promises.push(
          addressServices.getUserAddresses(user.id).then(response => {
            setUserAddresses(response.addresses);
            setAlreadyFetchedAddresses(true);
          }),
        );
      }

      if (
        includeOrganizationAddresses &&
        user?.organization?.id &&
        !alreadyFetchedOrganizationAddresses
      ) {
        promises.push(
          addressServices
            .getOrganizationAddresses(user.organization.id)
            .then(response => {
              setOrganizationAddresses(response.addresses);
              setAlreadyFetchedOrganizationAddresses(true);
            }),
        );
      }

      if (promises.length > 0) {
        try {
          await Promise.all(promises);
        } catch (err) {
          console.log('Error while fetching addresses:', err);
          setError(err);
        }
      }
      setIsLoading(false);
    };

    fetchAddresses();
  }, [
    user?.id,
    user?.organization?.id,
    alreadyFetchedAddresses,
    alreadyFetchedOrganizationAddresses,
    includeOrganizationAddresses,
    setAlreadyFetchedAddresses,
    setAlreadyFetchedOrganizationAddresses,
    setOrganizationAddresses,
    setUserAddresses,
  ]);

  const allAddresses = includeOrganizationAddresses
    ? [...userAddresses, ...organizationAddresses]
    : userAddresses;

  return {
    addresses: allAddresses,
    isLoading,
    error,
  };
};
