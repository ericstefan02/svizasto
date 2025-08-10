import * as Keychain from 'react-native-keychain';

export const storeTokens = async (authToken: string, refreshToken?: string) => {
  try {
    await Keychain.setGenericPassword('authToken', authToken, {
      service: 'authToken',
    });
    if (refreshToken) {
      await Keychain.setGenericPassword('refreshToken', refreshToken, {
        service: 'refreshToken',
      });
    }
  } catch (err: any) {
    console.error('Error storing toknens', err);
  }
};

export const getToken = async (
  key: 'authToken' | 'refreshToken',
): Promise<string | null> => {
  try {
    const credentials = await Keychain.getGenericPassword({service: key});
    return credentials ? credentials.password : null;
  } catch (err: any) {
    console.error('Error retriving tokens', err);
    return null;
  }
};

export const removeTokens = async () => {
  try {
    await Keychain.resetGenericPassword({service: 'authToken'});
    await Keychain.resetGenericPassword({service: 'refreshToken'});
  } catch (err: any) {
    console.error('Error removing tokens', err);
  }
};
