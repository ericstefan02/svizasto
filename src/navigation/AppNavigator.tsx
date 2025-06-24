import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from '../screens/Home';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Categories from '../screens/Categories';
import ProductsSearch from '../screens/ProductsSearch';
import {Category, Product} from '../interfaces';
import SingleProduct from '../screens/SingleProduct';
import Cart from '../screens/Cart';
import Community from '../screens/Community';

export type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Register: undefined;
  Categories: undefined;
  ProductsSearch: {category: Category} | undefined;
  SingleProduct: {product: Product};
  Cart: undefined;
  Community: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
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
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
