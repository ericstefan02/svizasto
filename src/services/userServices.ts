import apiClient from '../api';
import type {
  AddressBody,
  LoginResponse,
  RegisterEmail,
  RegisterUniqueNumber,
  UserAddress,
} from '../interfaces';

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

export default {
  login,
  logout,
  registerWithEmail,
  registerWithUniqueNumber,
  getUserAddresses,
  createUserAddress,
};
