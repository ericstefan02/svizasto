import {useEffect} from 'react';
import {useLogin} from '../hooks/useLogin';
import apiClient from '.';
import {StackActions, useNavigation} from '@react-navigation/native';

const AxiosUnothorizedHandler = ({children}: {children?: React.ReactNode}) => {
  const {logoutLocally} = useLogin();
  const navigation = useNavigation();

  useEffect(() => {
    const responseInterceptor = apiClient.interceptors.response.use(
      response => response,
      async error => {
        const {status} = error.response || {};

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

export default AxiosUnothorizedHandler;
