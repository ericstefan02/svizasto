import {Address, AddressObj} from '../interfaces';

export const formatUserAddress = (userAddress: Address) => {
  if (!userAddress) {
    return '';
  }

  const {district, city, street, label} = userAddress;

  return label
    ? label
    : [city.name, district?.name, street].filter(Boolean).join(', ');
};

export const formatOrderAddress = (orderAddress: AddressObj) => {
  const {cityName, districtName, street} = orderAddress;
  return [cityName, districtName, street].filter(Boolean).join(', ');
};

export const formatDateEUtime = (timestamp: string | null, showTime = true) => {
  if (!timestamp) {
    return null;
  }

  const date = new Date(timestamp);

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${day}.${month}.${year} ${showTime ? `| ${hours}:${minutes}` : ''}`;
};
