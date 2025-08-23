import {Pressable, View} from 'react-native';
import {Product} from '../../interfaces';
import useCartStore from '../../stores/useCartStore';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors.js';
import CustomText from '../common/CustomText';

type cardSize = 'sm' | 'lg';

interface ProductCartControlProps {
  product: Product;
  size?: cardSize;
}

const ProductCartControl: React.FC<ProductCartControlProps> = ({
  product,
  size = 'lg',
}) => {
  const products = useCartStore(state => state.products);
  const addProduct = useCartStore(state => state.addProduct);
  const removeProduct = useCartStore(state => state.removeProduct);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const productCount = products.find(p => p.id === product.id)?.quantity;

  const decreaseDisabled = productCount === 1;

  const handleAddProduct = () => {
    addProduct({...product, quantity: 1});
  };

  const handleDecreaseQuantity = () => {
    if (productCount) {
      updateQuantity(product, productCount - 1);
    }
  };

  const handleIncreaseQuantity = () => {
    if (productCount) {
      updateQuantity(product, productCount + 1);
    }
  };

  const dimensionsBySize = {
    sm: {
      wrapper: 'gap-[5px] px-2.5 py-1.5',
      iconsSize: 15,
      count: 'text-[16px] min-w-[19px]',
      addButton: {
        iconSize: 18,
        wrapper: 'h-10 w-10 border',
      },
    },
    lg: {
      wrapper: 'gap-3 px-4 py-2.5',
      iconsSize: 22,
      count: 'text-xl min-w-[20px]',
      addButton: {
        iconSize: 28,
        wrapper: 'h-16 w-16 border-[1.5px]',
      },
    },
  };

  return (
    <View>
      {productCount ? (
        <View
          className={`flex-row items-center bg-primary-800 rounded-full border border-secondary-500 ${dimensionsBySize[size].wrapper}`}>
          <Pressable onPress={() => removeProduct(product)}>
            <Ionicons
              color={colors.secondary_500}
              name="close-outline"
              size={dimensionsBySize[size].iconsSize}
            />
          </Pressable>
          <Pressable
            disabled={decreaseDisabled}
            className={`${decreaseDisabled ? 'opacity-50' : ''}`}
            onPress={handleDecreaseQuantity}>
            <Ionicons
              color={colors.secondary_500}
              name="remove-outline"
              size={dimensionsBySize[size].iconsSize}
            />
          </Pressable>
          <CustomText
            className={`text-neutral-50 font-bold ${dimensionsBySize[size].count} text-center leading-tight`}>
            {productCount}
          </CustomText>
          <Pressable onPress={handleIncreaseQuantity}>
            <Ionicons
              color={colors.secondary_500}
              name="add-outline"
              size={dimensionsBySize[size].iconsSize}
            />
          </Pressable>
        </View>
      ) : (
        <Pressable
          className={`${dimensionsBySize[size].addButton.wrapper} items-center justify-center border-secondary-500 rounded-full bg-primary-800`}
          onPress={handleAddProduct}>
          <MaterialCommunityIcons
            name="cart-plus"
            color={colors.secondary_500}
            size={dimensionsBySize[size].addButton.iconSize}
          />
        </Pressable>
      )}
    </View>
  );
};

export default ProductCartControl;
