import {User} from '../interfaces';
import {removeTokens, storeTokens} from '../services/keychainService';
import userServices from '../services/userServices';
import useUserStore from '../stores/useUserStore';

export const useLogin = () => {
  const saveUserToStore = useUserStore(state => state.setUser);
  const resetUserInStore = useUserStore(state => state.resetUser);

  const login = async (email: string, password: string): Promise<User> => {
    try {
      const loginData = await userServices.login(email, password);

      if (!loginData || !loginData.accessToken || !loginData.refreshToken) {
        throw new Error('Invalid login response: Missing user or tokens.');
      }

      await storeTokens(loginData.accessToken, loginData.refreshToken);
      saveUserToStore(loginData.user);
      return loginData.user;
    } catch (err) {
      console.error('Login failed:', err);
      throw err;
    }
  };

  const logout = async () => {
    try {
      await userServices.logout();
    } catch (err) {
      console.error(
        'Server logout failed (continuing with local logout):',
        err,
      );
    } finally {
      await logoutLocally();
    }
  };

  const logoutLocally = async () => {
    await removeTokens();
    resetUserInStore();
  };

  return {
    login,
    logout,
    logoutLocally,
  };
};
