import apiClient from '../api';
import type {
  AddressBody,
  LoginResponse,
  RegisterEmail,
  RegisterUniqueNumber,
  User,
  UserAddress,
  UserSavings,
} from '../interfaces';
import {UserEditFormValues} from '../validation/userEditSchema';

const login = async (
  email: string,
  password: string,
): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>('auth/login', {
    email,
    password,
  });
  return response.data;
};

const logout = async (): Promise<boolean> => {
  const response = await apiClient.post<boolean>('auth/logout');
  return response.data;
};

const registerWithEmail = async (body: RegisterEmail) => {
  const response = await apiClient.post('user/register/email', body);
  return response.data;
};

const registerWithUniqueNumber = async (body: RegisterUniqueNumber) => {
  const response = await apiClient.post(
    'user/register/user-unique-identifier',
    body,
  );
  return response.data;
};

const getUserAddresses = async (
  userId: string,
): Promise<{addresses: UserAddress[]}> => {
  const response = await apiClient.get<{addresses: UserAddress[]}>(
    'user/addresses',
    {
      params: {
        userId,
      },
    },
  );
  return response.data;
};

const createUserAddress = async (body: AddressBody): Promise<UserAddress> => {
  const response = await apiClient.post<UserAddress>('user/address', body);
  return response.data;
};

const editUser = async (
  userId: string,
  body: UserEditFormValues,
): Promise<User> => {
  const response = await apiClient.put<User>(`user/${userId}`, body);
  return response.data;
};

const deleteUser = async (userId: string) => {
  const response = await apiClient.delete(`user/${userId}`);
  return response.data;
};

const getUserSavings = async (
  page: number,
  limit: number,
  userId: string,
): Promise<{total: number; userSavings: UserSavings[]}> => {
  const response = await apiClient.get<{
    total: number;
    userSavings: UserSavings[];
  }>('user/savings', {
    params: {page, limit, userId},
  });
  return response.data;
};

export default {
  login,
  logout,
  registerWithEmail,
  registerWithUniqueNumber,
  getUserAddresses,
  createUserAddress,
  deleteUser,
  editUser,
  getUserSavings,
};
