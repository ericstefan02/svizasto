import {Pressable, Text, View} from 'react-native';
import useCartStore from '../../stores/useCartStore';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import Ionicon from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';

const CartShortcut: React.FC = () => {
  const navigation = useCustomNavigation();
  const products = useCartStore(state => state.products);
  if (!products.length) {
    return null;
  }

  return (
    <View className="absolute bottom-[76px] left-10">
      <Pressable
        className="flex-row items-center gap-3 px-4 py-1.5 bg-primary-800 rounded-full border border-secondary-500"
        onPress={() => {
          navigation.navigate('Cart');
        }}>
        <Ionicon
          size={24}
          name="bag-handle-outline"
          color={colors.secondary_500}
        />
        <Text className="text-secondary-500 font-medium">
          Korpa ({products.length})
        </Text>
      </Pressable>
    </View>
  );
};

export default CartShortcut;
