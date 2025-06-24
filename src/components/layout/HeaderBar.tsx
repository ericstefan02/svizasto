import {Pressable, Text, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import UserPicture from '../User/UserPicture';
import useCartStore from '../../stores/useCartStore';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

const HeaderBar = () => {
  const navigation = useCustomNavigation();

  const productsInCart = useCartStore(state => state.products.length);

  const productsCount = () => {
    if (productsInCart < 10) {
      return productsInCart;
    }
    return '9+';
  };

  return (
    <View className="flex-row items-center w-full h-16 p-4">
      <Pressable>
        <Ionicons name="menu-outline" size={24} color={colors.secondary_500} />
      </Pressable>
      <View className="flex-row items-center ml-auto gap-4">
        <Pressable>
          <Ionicons
            name="notifications-outline"
            size={24}
            color={colors.secondary_500}
          />
        </Pressable>
        <Pressable
          className="relative"
          onPress={() => {
            navigation.navigate('Cart');
          }}>
          <Ionicons
            name="cart-outline"
            size={24}
            color={colors.secondary_500}
          />
          {!!productsInCart && (
            <View className="absolute bg-secondary-500  -top-1 -right-2 items-center justify-center rounded-full h-[18px] w-[18px]">
              <Text className="text-primary-700 font-bold text-xs">
                {productsCount()}
              </Text>
            </View>
          )}
        </Pressable>
        <UserPicture />
      </View>
    </View>
  );
};

export default HeaderBar;
