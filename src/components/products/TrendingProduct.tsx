import {Image, Pressable, StyleSheet, View} from 'react-native';
import {Product} from '../../interfaces';
import CustomText from '../common/CustomText';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import {GlobalStyles} from '../../assets/style/GlobalStyles';
import ProductActionLabel from './ProductActionLabel';
import {formatPriceRSD} from '../../utils';

interface TrendingProductProps {
  product: Product;
}

const TrendingProduct: React.FC<TrendingProductProps> = ({product}) => {
  const navigation = useCustomNavigation();
  return (
    <Pressable
      className="rounded-xl bg-neutral-50 p-4 mt-6 mb-4 gap-2 relative items-center"
      style={GlobalStyles.productCardHolder}
      onPress={() => {
        navigation.navigate('SingleProduct', {product});
      }}>
      <ProductActionLabel product={product} />
      <Image
        source={{uri: product.picture}}
        style={styles.trendingProductPicture}
      />
      <View className="items-center justify-center min-h-[44px]">
        <CustomText
          className="text-suplementary-700 font-medium w-[184px] text-center"
          numberOfLines={2}
          ellipsizeMode="tail">
          {product.name}
        </CustomText>
      </View>
      <CustomText className="text-lg font-bold text-suplementary-700">
        {formatPriceRSD(product.actionPrice ?? product.price)}
      </CustomText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  trendingProductPicture: {
    resizeMode: 'contain',
    width: '100%',
    height: 96,
  },
});

export default TrendingProduct;
