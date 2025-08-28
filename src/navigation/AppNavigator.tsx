import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from '../screens/Home';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Categories from '../screens/Categories';
import ProductsSearch from '../screens/ProductsSearch';
import {Category, Order, Product} from '../interfaces';
import SingleProduct from '../screens/SingleProduct';
import Cart from '../screens/Cart';
import Community from '../screens/Community';
import Notifications from '../screens/Notifications';
import UserProfile from '../screens/UserProfile';
import Offers from '../screens/Offers';
import AxiosUnothorizedHandler from '../api/AxiosUnauthorizedHandler';
import useUserStore from '../stores/useUserStore';
import {useEffect} from 'react';
import organizationServices from '../services/organizationServices';
import manufacturersServices from '../services/manufacturersServices';
import useOrganizationsStore from '../stores/useOrganizationsStore';
import useManufacturersStore from '../stores/useManufacturersStore';
import categoryServices from '../services/categoryServices';
import useCategoriesStore from '../stores/useCategoriesStore';
import UserOrdersHistory from '../screens/UserOrdersHistory';
import SingleUserOrder from '../screens/SingleUserOrder';
import AddressCreationScreen from '../screens/AddressCreationScreen';
import UserAddressesScreen from '../screens/UserAddressesScreen';
import useCommonStore from '../stores/useCommonStore';
import UserSavings from '../screens/UserSavings';

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Register: undefined;
  Categories: undefined;
  ProductsSearch: {category: Category} | undefined;
  SingleProduct: {product: Product};
  Cart: undefined;
  Community: undefined;
  Notifications: undefined;
  UserProfile: undefined;
  Offers: undefined;
  UserOrdersHistory: undefined;
  AddressCreationScreen: undefined;
  SingleUserOrder: {order: Order};
  UserAddressesScreen: undefined;
  UserSavings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const isUserLoaded = useUserStore(state => state.isUserLoaded);
  const setShowBootSplashScreen = useCommonStore(
    state => state.setShowBootSplashScreen,
  );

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
        console.log('Error while fetching parent categories');
      }
    };

    // Fetch data required across whole app

    const fetchData = async () => {
      const calls = [
        getAllOrganizations(),
        getPlatinumManufacturers(),
        getParentCategories(),
      ];
      await Promise.all(calls);
      setShowBootSplashScreen(true);
    };

    fetchData();
  }, [isUserLoaded, setShowBootSplashScreen]);

  return (
    <NavigationContainer>
      <AxiosUnothorizedHandler>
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
            <Stack.Screen
              name="UserAddressesScreen"
              component={UserAddressesScreen}
            />
            <Stack.Screen name="UserSavings" component={UserSavings} />
          </Stack.Group>
        </Stack.Navigator>
      </AxiosUnothorizedHandler>
    </NavigationContainer>
  );
};

export default AppNavigator;
