import {UserAddress} from '../interfaces';

export const formatUserAddress = (userAddress: UserAddress) => {
  if (!userAddress) {
    return '';
  }
  const {state, district, city, address} = userAddress;
  return `${state}, ${district}, ${city}, ${address}`;
};
