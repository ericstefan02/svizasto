import {Image, Pressable, StyleSheet, View} from 'react-native';
import {Product} from '../../interfaces';
import CustomText from '../common/CustomText';
import {GlobalStyles} from '../../assets/style/GlobalStyles';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import {formatPriceRSD} from '../../utils';
import ProductActionLabel from '../products/ProductActionLabel';

interface ProductOfferCardProps {
  product: Product;
  holderClassName?: string;
}
const ProductOfferCard: React.FC<ProductOfferCardProps> = ({
  product,
  holderClassName = '',
}) => {
  const navigation = useCustomNavigation();
  return (
    <Pressable
      className={`${holderClassName} -mx-2 max-w-[50%] w-full bg-neutral-50 rounded-xl p-4 gap-2 items-center relative`}
      style={GlobalStyles.productCardHolder}
      onPress={() => {
        navigation.navigate('SingleProduct', {product});
      }}>
      <ProductActionLabel product={product} />
      <Image source={{uri: product.picture}} style={styles.image} />
      <View className="min-h-10 justify-center">
        <CustomText
          className="font-semibold text-suplementary-700 leading-tight text-center"
          numberOfLines={2}
          ellipsizeMode="tail">
          {product.name}
        </CustomText>
      </View>

      <CustomText className="leading-tight line-through text-suplementary-700 font-medium">
        {formatPriceRSD(product.price)}
      </CustomText>

      <View className="px-2.5 py-1.5 bg-suplementary-500 rounded-full">
        <CustomText className="leading-tight font-bold text-neutral-50 text-lg">
          {formatPriceRSD(product.actionPrice)}
        </CustomText>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  image: {
    resizeMode: 'contain',
    width: '100%',
    height: 96,
  },
});
export default ProductOfferCard;
