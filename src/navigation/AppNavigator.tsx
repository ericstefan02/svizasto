import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from '../screens/Home';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Categories from '../screens/Categories';
import ProductsSearch from '../screens/ProductsSearch';
import {Address, Category, Order, Product} from '../interfaces';
import SingleProduct from '../screens/SingleProduct';
import Cart from '../screens/Cart';
import Community from '../screens/Community';
import Notifications from '../screens/Notifications';
import UserProfile from '../screens/UserProfile';
import Offers from '../screens/Offers';
import AxiosErrorHandler from '../api/AxiosErrorHandler';
import useUserStore from '../stores/useUserStore';
import {useEffect, useState} from 'react';
import organizationServices from '../services/organizationServices';
import manufacturersServices from '../services/manufacturersServices';
import useOrganizationsStore from '../stores/useOrganizationsStore';
import useManufacturersStore from '../stores/useManufacturersStore';
import categoryServices from '../services/categoryServices';
import useCategoriesStore from '../stores/useCategoriesStore';
import UserOrdersHistory from '../screens/UserOrdersHistory';
import SingleUserOrder from '../screens/SingleUserOrder';
import AddressCreationScreen from '../screens/AddressCreationScreen';
import useCommonStore from '../stores/useCommonStore';
import UserSavings from '../screens/UserSavings';
import offerServices from '../services/offerServices';
import useOffersStore from '../stores/useOffersStore';
import orderServices from '../services/orderServices';
import useProductsStore from '../stores/useProductsStore';
import productServices from '../services/productServices';
import TermsOfUse from '../screens/TermsOfUse';
import PrivacyPolicy from '../screens/PrivacyPolicy';
import ForgotPassword from '../screens/ForgotPassword';
import ResetPassword from '../screens/ResetPassword';
import {useLogin} from '../hooks/useLogin';
import userServices from '../services/userServices';

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Register: undefined;
  Categories: undefined;
  ProductsSearch: {category?: Category; manufacturerId?: number} | undefined;
  SingleProduct: {product: Product};
  Cart: undefined;
  Community: undefined;
  Notifications: undefined;
  UserProfile: undefined;
  Offers: undefined;
  UserOrdersHistory: undefined;
  AddressCreationScreen: {address: Address} | undefined;
  SingleUserOrder: {order: Order};
  UserSavings: undefined;
  TermsOfUse: undefined;
  PrivacyPolicy: undefined;
  ForgotPassword: undefined;
  ResetPassword: {email: string; resetToken: string};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const config = {
  screens: {
    ResetPassword: {
      path: 'user-control/reset-password',
    },
  },
};

const linking = {
  prefixes: [
    'svizasto://',
    'https://admin.svizasto.com',
    'https://staging-admin.svizasto.com',
  ],
  config,
};

const AppNavigator = () => {
  const isUserLoaded = useUserStore(state => state.isUserLoaded);
  const [loadingInitData, setLoadingInitData] = useState(true);
  const setShowBootSplashScreen = useCommonStore(
    state => state.setShowBootSplashScreen,
  );

  const {logout} = useLogin();

  const logoutUserIfNeeded = async () => {
    const user = useUserStore.getState().user;
    let isLogoutNeeded = false;
    if (user?.verifyExpirationDate) {
      const currentDate = new Date();
      const expirationDate = new Date(user.verifyExpirationDate);
      if (currentDate > expirationDate) {
        isLogoutNeeded = true;
      }
    }
    if (isLogoutNeeded) {
      await userServices.checkAndUnverifyExpiredUser(user!.id);
      await logout();
    }
  };

  useEffect(() => {
    const getAllOrganizations = async () => {
      try {
        const response = await organizationServices.getAllOrganizations();
        useOrganizationsStore
          .getState()
          .setOrganizations(response.organizations);
      } catch (err) {
        console.log('Error while fetching all organizations', err);
      }
    };

    const getPlatinumManufacturers = async () => {
      try {
        const response =
          await manufacturersServices.getManufacturersWithPagination(
            1,
            12,
            'PLATINUM',
          );
        useManufacturersStore
          .getState()
          .setPremiumManufacturers(response.suppliers);
      } catch (err) {
        console.log('Error while fetching platinum manufacturers', err);
      }
    };

    const getParentCategories = async () => {
      try {
        const response = await categoryServices.getAllParentCategories();
        useCategoriesStore.getState().setParentCategories(response);
      } catch (err) {
        console.log('Error while fetching parent categories', err);
      }
    };

    const getPremiumManufacturerOffers = async () => {
      try {
        const response = await offerServices.getOffersWithPagination(
          1,
          12,
          'SUPPLIER',
          'SPECIAL',
          true,
        );
        useOffersStore.getState().setPremiumOffers(response.offers);
      } catch (err) {
        console.log('Error while fetching premium offers', err);
      }
    };

    const getTrendingProducts = async () => {
      try {
        const response = await orderServices.getTrendingProducts();
        const ids = response.map(i => i.id);
        const wholeProducts = await productServices.getLiveProductsByIds(ids);
        useProductsStore.getState().setTrendingProducts(wholeProducts);
      } catch (err) {
        console.log('Error while fetching trending products', err);
      }
    };

    // Fetch data required across whole app

    const fetchData = async () => {
      if (!isUserLoaded) {
        return;
      }
      const calls = [
        getAllOrganizations(),
        getPlatinumManufacturers(),
        getParentCategories(),
        getPremiumManufacturerOffers(),
        getTrendingProducts(),
      ];
      await Promise.all(calls);
      await logoutUserIfNeeded();
      setLoadingInitData(false);
      setShowBootSplashScreen(true);
    };

    fetchData();
    // dodao zbog logoutUserIfNeeded
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUserLoaded, setShowBootSplashScreen]);

  if (loadingInitData) {
    return null;
  }

  return (
    <NavigationContainer linking={linking}>
      <AxiosErrorHandler>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{animation: 'ios_from_right'}}>
          <Stack.Group screenOptions={{headerShown: false}}>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
            <Stack.Screen name="Categories" component={Categories} />
            <Stack.Screen name="ProductsSearch" component={ProductsSearch} />
            <Stack.Screen name="SingleProduct" component={SingleProduct} />
            <Stack.Screen name="Cart" component={Cart} />
            <Stack.Screen name="Community" component={Community} />
            <Stack.Screen name="Notifications" component={Notifications} />
            <Stack.Screen name="UserProfile" component={UserProfile} />
            <Stack.Screen name="Offers" component={Offers} />
            <Stack.Screen name="SingleUserOrder" component={SingleUserOrder} />
            <Stack.Screen
              name="UserOrdersHistory"
              component={UserOrdersHistory}
            />
            <Stack.Screen
              name="AddressCreationScreen"
              component={AddressCreationScreen}
            />
            <Stack.Screen name="UserSavings" component={UserSavings} />
            <Stack.Screen name="TermsOfUse" component={TermsOfUse} />
            <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
            <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
            <Stack.Screen name="ResetPassword" component={ResetPassword} />
          </Stack.Group>
        </Stack.Navigator>
      </AxiosErrorHandler>
    </NavigationContainer>
  );
};

export default AppNavigator;
