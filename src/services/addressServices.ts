import apiClient from '../api';
import {Address, AddressBody, City, District} from '../interfaces';

const getUserAddresses = async (
  userId: string,
): Promise<{addresses: Address[]; total: number}> => {
  const response = await apiClient.get('address/user', {params: {userId}});
  return response.data;
};

const getOrganizationAddresses = async (
  organizationId: number,
): Promise<{addresses: Address[]; total: number}> => {
  const response = await apiClient.get('address/organization', {
    params: {organizationId},
  });
  return response.data;
};

const createAddress = async (body: AddressBody): Promise<Address> => {
  const response = await apiClient.post<Address>('address', body);
  return response.data;
};

const getAllCities = async (): Promise<City[]> => {
  const response = await apiClient.get<City[]>('address/cities');
  return response.data;
};

const getDistrictsForCity = async (cityId: number): Promise<District[]> => {
  const response = await apiClient.get<District[]>('address/districts', {
    params: {
      cityId,
    },
  });
  return response.data;
};

const deleteAddress = async (addressId: number) => {
  const response = await apiClient.delete(`address/${addressId}`);
  return response.data;
};

const updateAddress = async (
  addressId: number,
  body: Omit<AddressBody, 'type'>,
): Promise<Address> => {
  const response = await apiClient.put<Address>(`address/${addressId}`, body);
  return response.data;
};

export default {
  getUserAddresses,
  createAddress,
  getAllCities,
  getDistrictsForCity,
  getOrganizationAddresses,
  deleteAddress,
  updateAddress,
};
