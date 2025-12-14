/* eslint-disable react-native/no-inline-styles */
import {Image, Pressable, View} from 'react-native';
import {CartProduct} from '../../interfaces';
import ProductCartControl from './ProductCartControl';
import useCartStore from '../../stores/useCartStore';
import {useMemo} from 'react';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import CustomText from '../common/CustomText';
import {GlobalStyles} from '../../assets/style/GlobalStyles';
import {formatPriceRSD, formatUnit} from '../../utils';

interface CartProductCardProps {
  product: CartProduct;
  wrapperClassName?: string;
}

const CartProductCard: React.FC<CartProductCardProps> = ({
  product,
  wrapperClassName = '',
}) => {
  const navigation = useCustomNavigation();

  const products = useCartStore(state => state.products);
  const productInCart = products.find(p => p.id === product.id);
  const productPriceInCart = useMemo(() => {
    if (productInCart) {
      const value =
        (productInCart.actionPrice || productInCart.price) *
        productInCart.quantity;
      return value;
    }
    return 0;
  }, [productInCart]);

  const handleProductPressed = () => {
    navigation.navigate('SingleProduct', {product});
  };
  return (
    <Pressable
      onPress={handleProductPressed}
      className={`${wrapperClassName} p-4 bg-neutral-50 rounded-lg gap-4 relative`}
      style={GlobalStyles.productCardHolder}>
      <View className="flex-row gap-4 items-start">
        <Image
          source={{uri: product.picture}}
          style={{height: 80, width: 80, resizeMode: 'contain'}}
          className="rounded-md"
        />
        <View className="flex-1 gap-1">
          <CustomText className="font-bold text-lg text-suplementary-500">
            {product.name}
          </CustomText>
          <CustomText className="text-sm font-medium text-suplementary-500">
            {product.supplier.name}
          </CustomText>
          <CustomText className="text-suplementary-500 font-bold text-sm">
            {formatPriceRSD(product.actionPrice || product.price)} /{' '}
            {product.weight}
            {formatUnit(product.unit)}
          </CustomText>
        </View>
      </View>
      <View className="flex-row items-center justify-between">
        <CustomText className="text-lg font-bold text-suplementary-500">
          Ukupno:{' '}
          <CustomText className="text-suplementary-700">
            {formatPriceRSD(productPriceInCart)}
          </CustomText>
        </CustomText>
      </View>
      <View className="absolute right-0 bottom-0">
        <ProductCartControl product={product} size="sm" theme="light" />
      </View>
    </Pressable>
  );
};

export default CartProductCard;
