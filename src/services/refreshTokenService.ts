import apiClient from '../api';

export const refreshTokenService = async (
  token: string,
): Promise<string | null> => {
  const response = await apiClient.post<{accessToken: string} | null>(
    'auth/refresh',
    {refresh: token},
  );

  return response.data?.accessToken || null;
};
