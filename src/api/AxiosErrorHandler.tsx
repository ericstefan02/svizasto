import {useEffect} from 'react';
import {useLogin} from '../hooks/useLogin';
import apiClient from '.';
import {StackActions, useNavigation} from '@react-navigation/native';
import useCommonStore from '../stores/useCommonStore';

const AxiosErrorHandler = ({children}: {children?: React.ReactNode}) => {
  const {logoutLocally} = useLogin();
  const navigation = useNavigation();

  useEffect(() => {
    const responseInterceptor = apiClient.interceptors.response.use(
      response => response,
      async error => {
        const {status} = error.response || {};

        if (error.code === 'ERR_NETWORK' || !error.response) {
          // kada ne stigne response sa servera to u najvecem broju slucaja znaci da je greska vezana za mrezu
          useCommonStore.getState().setShowNetworkErrorModal(true);
          return Promise.reject(error);
        }

        if (status === 401) {
          await logoutLocally();
          const state = navigation.getState();
          const activeRoute = state?.routes[state.index];
          if ((activeRoute && activeRoute.name !== 'Login') || !activeRoute) {
            navigation.dispatch(StackActions.replace('Login'));
          }
        }
        return Promise.reject(error);
      },
    );
    return () => {
      apiClient.interceptors.response.eject(responseInterceptor);
    };
  }, [logoutLocally, navigation]);

  return children || null;
};

export default AxiosErrorHandler;
