/* eslint-disable react-native/no-inline-styles */
import {Image, Text, View} from 'react-native';
import {CartProduct} from '../../interfaces';
import ProductCartControl from './ProductCartControl';
import useCartStore from '../../stores/useCartStore';
import {useMemo} from 'react';

interface CartProductCardProps {
  product: CartProduct;
  wrapperClassName?: string;
}

const CartProductCard: React.FC<CartProductCardProps> = ({
  product,
  wrapperClassName = '',
}) => {
  const products = useCartStore(state => state.products);
  const productInCart = products.find(p => p.name === product.name);
  const productPriceInCart = useMemo(() => {
    if (productInCart) {
      return productInCart?.price * productInCart?.quantity;
    }
    return 0;
  }, [productInCart]);
  return (
    <View
      className={`${wrapperClassName} p-4 bg-primary-800 rounded-md gap-4 border border-primary-600/80`}>
      <View className="flex-row gap-4 items-start">
        <Image
          source={{uri: product.url}}
          style={{height: 80, width: 80}}
          className="rounded-md"
        />
        <View className="flex-1 gap-1">
          <Text className="font-bold text-lg text-neutral-50">
            {product.name}
          </Text>
          <Text className="text-sm font-medium text-neutral-50">
            {product.manufacturer}
          </Text>
          <Text className="text-neutral-50 font-bold">
            {product.price} din / {product.unit}
          </Text>
        </View>
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-lg font-bold text-neutral-50">
          Cena artikala: {productPriceInCart} din
        </Text>
        <ProductCartControl product={product} size="sm" />
      </View>
    </View>
  );
};

export default CartProductCard;
