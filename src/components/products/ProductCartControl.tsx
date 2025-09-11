import {Pressable, View} from 'react-native';
import {Product} from '../../interfaces';
import useCartStore from '../../stores/useCartStore';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors.js';
import CustomText from '../common/CustomText';
import Toast from 'react-native-toast-message';

type cardSize = 'sm' | 'lg';

interface ProductCartControlProps {
  product: Product;
  vertical?: boolean;
  size?: cardSize;
  textVariant?: boolean;
  theme?: 'light' | 'dark';
}

const ProductCartControl: React.FC<ProductCartControlProps> = ({
  product,
  vertical = false,
  size = 'lg',
  textVariant = false,
  theme = 'dark',
}) => {
  const products = useCartStore(state => state.products);
  const addProduct = useCartStore(state => state.addProduct);
  const removeProduct = useCartStore(state => state.removeProduct);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const productCount = products.find(p => p.id === product.id)?.quantity;

  const decreaseDisabled = productCount === 1;
  const increaseDisabled = product.maxPerOrderQuantity
    ? Number(productCount) === Number(product.maxPerOrderQuantity)
    : false;

  const handleAddProduct = () => {
    addProduct({...product, quantity: 1});
  };

  // neki problem ima sa event propagationom, pa se zbog toga disable proverava direktno unutar metoda
  const handleDecreaseQuantity = () => {
    if (decreaseDisabled) {
      return;
    }
    if (productCount) {
      updateQuantity(product, productCount - 1);
    }
  };

  const handleIncreaseQuantity = () => {
    if (increaseDisabled) {
      Toast.show({
        text1: 'Obaveštenje',
        text2: `Količina ovog proizvoda je ograničena po porudžbini i iznosi ${product.maxPerOrderQuantity}`,
        type: 'info',
      });
      return;
    }
    if (productCount) {
      updateQuantity(product, productCount + 1);
    }
  };

  const dimensionsBySize = {
    sm: {
      wrapper: 'gap-2 px-2.5 py-1.5',
      iconsSize: 20,
      count: 'text-[18px] min-w-[20px]',
      addButton: {
        iconSize: 22,
        wrapper: 'min-h-10 min-w-10 border',
      },
    },
    lg: {
      wrapper: 'gap-2.5 px-3.5 py-2.5',
      iconsSize: 22,
      count: 'text-xl min-w-[20px]',
      addButton: {
        iconSize: 26,
        wrapper: 'min-h-12 min-w-12 border-[1.5px]',
      },
    },
  };

  return (
    <View>
      {productCount ? (
        <View
          className={`${vertical ? 'flex-col' : 'flex-row'} items-center ${
            theme === 'light' ? 'bg-suplementary-500' : 'bg-suplementary-900'
          }  ${
            size === 'lg' ? 'border-suplementary-700' : 'border-transparent'
          } ${size === 'lg' ? 'rounded-full' : 'rounded-tl-lg rounded-br-lg'} ${
            dimensionsBySize[size].wrapper
          }`}>
          <Pressable hitSlop={6} onPress={() => removeProduct(product)}>
            <Ionicons
              color={colors.highlight}
              name="close-outline"
              size={dimensionsBySize[size].iconsSize}
            />
          </Pressable>
          <Pressable
            hitSlop={6}
            className={`${decreaseDisabled && 'opacity-50'}`}
            onPress={handleDecreaseQuantity}>
            <Ionicons
              color={colors.highlight}
              name="remove-outline"
              size={dimensionsBySize[size].iconsSize}
            />
          </Pressable>
          <CustomText
            className={`text-neutral-50 font-bold ${dimensionsBySize[size].count} text-center leading-tight`}>
            {productCount}
          </CustomText>
          <Pressable
            hitSlop={6}
            className={`${increaseDisabled && 'opacity-50'}`}
            onPress={handleIncreaseQuantity}>
            <Ionicons
              color={colors.highlight}
              name="add-outline"
              size={dimensionsBySize[size].iconsSize}
            />
          </Pressable>
        </View>
      ) : (
        <Pressable
          className={`${dimensionsBySize[size].addButton.wrapper} ${
            textVariant ? 'px-4' : 'px-2'
          } flex-row gap-2 items-center justify-center  ${
            size === 'lg' ? 'border-suplementary-700' : 'border-transparent'
          } ${
            size === 'lg' ? 'rounded-full' : 'rounded-tl-lg rounded-br-lg'
          }  ${
            theme === 'light' ? 'bg-suplementary-500' : 'bg-suplementary-900'
          }`}
          onPress={handleAddProduct}>
          {textVariant && (
            <CustomText className="text-highlight font-medium leading-tight">
              Dodaj u korpu
            </CustomText>
          )}
          <Ionicons
            name="add"
            color={colors.highlight}
            size={dimensionsBySize[size].addButton.iconSize}
          />
        </Pressable>
      )}
    </View>
  );
};

export default ProductCartControl;
