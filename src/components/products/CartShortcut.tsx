import {Pressable} from 'react-native';
import useCartStore from '../../stores/useCartStore';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import Ionicon from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import CustomText from '../common/CustomText';

const CartShortcut: React.FC = () => {
  const navigation = useCustomNavigation();
  const products = useCartStore(state => state.products);
  if (!products.length) {
    return null;
  }

  return (
    <Pressable
      onPress={() => {
        navigation.navigate('Cart');
      }}
      className="h-[72px] bg-suplementary-100 mt-auto w-full flex flex-row gap-3 justify-center items-center">
      <Ionicon
        size={28}
        name="bag-handle-outline"
        color={colors.suplementary_500}
      />
      <CustomText className="text-suplementary-500 font-medium text-lg leading-tight">
        Pregledajte korpu ({products.length})
      </CustomText>
    </Pressable>
  );
};

export default CartShortcut;
