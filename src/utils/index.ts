import {UserAddress} from '../interfaces';

export const formatUserAddress = (userAddress: UserAddress) => {
  if (!userAddress) {
    return '';
  }

  const {district, city, address, label} = userAddress;
  return label ? label : `${city.name}, ${district.name}, ${address}`;
};

export const formatDateEUtime = (timestamp: string) => {
  if (!timestamp) {
    return null;
  }

  const date = new Date(timestamp);

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${day}.${month}.${year} ${hours}:${minutes}`;
};
