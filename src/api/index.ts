import axios, {AxiosError, InternalAxiosRequestConfig} from 'axios';
import Config from 'react-native-config';
import {getToken, storeTokens} from '../services/keychainService';
import {decodeJwtToken} from '../utils/jwt';
import {refreshTokenService} from '../services/refreshTokenService';

const apiClient = axios.create({
  baseURL: Config.API_URL,
});

const noRefreshRoutes = ['auth/login', 'auth/refresh', 'auth/logout'];
const publicRoutes = [
  'organization/all',
  'supplier',
  'category/all-parents',
  'offer',
  'order/top-items',
  'item/sync-cart-items',
];

let isRefreshing = false;

let failedQueue: Array<{
  resolve: (config: InternalAxiosRequestConfig) => void;
  reject: (error?: any) => void;
}> = [];

const processQueue = (
  error: AxiosError | null,
  token: string | null = null,
) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else if (token !== null) {
      prom.resolve({
        headers: {Authorization: `Bearer ${token}`},
      } as InternalAxiosRequestConfig);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    console.log('Request URL', `${config.baseURL}${config.url}`);
    const token = await getToken('authToken');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (
      config.headers?.Authorization &&
      !noRefreshRoutes.includes(config.url as string)
    ) {
      const decodedToken = decodeJwtToken(
        config.headers.Authorization as string,
      );

      const isTokenExpired = Date.now() >= decodedToken.exp * 1000;
      const refreshToken = await getToken('refreshToken');

      if (isTokenExpired) {
        const isPublic = publicRoutes.some(route =>
          (config.url as string).startsWith(route),
        );
        if (isPublic) {
          delete config.headers.Authorization;
          return config;
        }
        if (refreshToken) {
          if (isRefreshing) {
            return new Promise<InternalAxiosRequestConfig>(
              (resolve, reject) => {
                failedQueue.push({
                  resolve: (newConfigFromQueue: InternalAxiosRequestConfig) => {
                    config.headers.Authorization =
                      newConfigFromQueue.headers?.Authorization;
                    resolve(config);
                  },
                  reject: reject,
                });
              },
            );
          }

          isRefreshing = true;

          try {
            const newAuthToken = await refreshTokenService(refreshToken);
            if (newAuthToken) {
              await storeTokens(newAuthToken);
              config.headers.Authorization = `Bearer ${newAuthToken}`;
              processQueue(null, newAuthToken);
            } else {
              const error = new AxiosError(
                'Failed to refresh token: New auth token is null.',
                'TOKEN_REFRESH_FAILED',
                config,
                null,
                {status: 401, data: 'Refresh token invalid or expired.'} as any,
              );
              processQueue(error);
              return Promise.reject(error);
            }
          } catch (refreshError) {
            processQueue(refreshError as AxiosError);
            return Promise.reject(refreshError);
          } finally {
            isRefreshing = false;
          }
        }
      }
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

export default apiClient;
