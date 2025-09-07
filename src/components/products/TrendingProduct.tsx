import {Image, Pressable, StyleSheet, View} from 'react-native';
import {Product} from '../../interfaces';
import CustomText from '../common/CustomText';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

interface TrendingProductProps {
  product: Product;
}

const TrendingProduct: React.FC<TrendingProductProps> = ({product}) => {
  const navigation = useCustomNavigation();
  return (
    <Pressable
      className="rounded-xl bg-neutral-100 p-4 gap-2 items-center"
      onPress={() => {
        navigation.navigate('SingleProduct', {product});
      }}>
      <Image
        source={{uri: product.picture}}
        style={styles.trendingProductPicture}
      />
      <View className="items-center justify-center min-h-[44px]">
        <CustomText className="text-suplementary-700 font-medium w-[184px] text-center">
          {product.name}
        </CustomText>
      </View>
      <CustomText className="text-lg font-bold text-suplementary-700">
        {parseFloat(product.price as any).toFixed(2)} RSD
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
