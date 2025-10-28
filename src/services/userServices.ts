import apiClient from '../api';
import type {
  LoginResponse,
  RegisterEmail,
  RegisterUniqueNumber,
  User,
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

const sendResetPasswordRequest = async (email: string): Promise<void> => {
  await apiClient.post('user/forgot-password-init', {email});
};

const resetPassword = async (
  email: string,
  password: string,
  token: string,
): Promise<void> => {
  await apiClient.post('user/forgot-password-change', {
    email,
    password,
    token,
  });
};

const editUser = async (
  userId: string,
  body: UserEditFormValues,
): Promise<User> => {
  const response = await apiClient.put<User>(`user/${userId}`, body);
  return response.data;
};

const deactivateUser = async (
  userId: string,
  password: string,
): Promise<void> => {
  await apiClient.patch(`user/${userId}`, {password});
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

const getWeeklySavings = async (userId: string): Promise<number> => {
  const response = await apiClient.get<number>('user/weekly-saved', {
    params: {userId},
  });
  return response.data;
};

const getMonthlySavings = async (userId: string): Promise<number> => {
  const response = await apiClient.get<number>('user/monthly-saved', {
    params: {userId},
  });
  return response.data;
};

const getYearlysavings = async (userId: string): Promise<number> => {
  const response = await apiClient.get<number>('user/yearly-saved', {
    params: {
      userId,
    },
  });
  return response.data;
};

const checkAndUnverifyExpiredUser = async (userId: string): Promise<void> => {
  await apiClient.patch(
    'user/verify-expiration',
    {},
    {
      params: {id: userId},
    },
  );
};

export default {
  login,
  logout,
  registerWithEmail,
  registerWithUniqueNumber,
  deactivateUser,
  editUser,
  getUserSavings,
  getWeeklySavings,
  getMonthlySavings,
  getYearlysavings,
  sendResetPasswordRequest,
  resetPassword,
  checkAndUnverifyExpiredUser,
};
