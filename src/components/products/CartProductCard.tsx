/* eslint-disable react-native/no-inline-styles */
import {Image, Pressable, View} from 'react-native';
import {CartProduct} from '../../interfaces';
import ProductCartControl from './ProductCartControl';
import useCartStore from '../../stores/useCartStore';
import {useMemo} from 'react';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import CustomText from '../common/CustomText';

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
      return productInCart?.price * productInCart?.quantity;
    }
    return 0;
  }, [productInCart]);

  const handleProductPressed = () => {
    navigation.navigate('SingleProduct', {product});
  };
  return (
    <Pressable
      onPress={handleProductPressed}
      className={`${wrapperClassName} p-4 bg-primary-800 rounded-md gap-4 border border-primary-600/80`}>
      <View className="flex-row gap-4 items-start">
        <Image
          source={{uri: product.picture}}
          style={{height: 80, width: 80}}
          className="rounded-md"
        />
        <View className="flex-1 gap-1">
          <CustomText className="font-bold text-lg text-neutral-50">
            {product.name}
          </CustomText>
          <CustomText className="text-sm font-medium text-neutral-50">
            {product.supplier.name}
          </CustomText>
          <CustomText className="text-neutral-50 font-bold">
            {product.price} RSD / {product.unit}
          </CustomText>
        </View>
      </View>
      <View className="flex-row items-center justify-between">
        <CustomText className="text-lg font-bold text-neutral-50">
          Cena artikala:{' '}
          <CustomText className="text-secondary-500">
            {productPriceInCart}
          </CustomText>{' '}
          RSD
        </CustomText>
        <ProductCartControl product={product} size="sm" />
      </View>
    </Pressable>
  );
};

export default CartProductCard;
