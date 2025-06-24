/* eslint-disable react-native/no-inline-styles */
import {Image, ScrollView, Text, View} from 'react-native';
import {useCustomRoute} from '../hooks/useCustomRoute';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import ProductLabel from '../components/products/ProductLabel';
import ProductCartControl from '../components/products/ProductCartControl';

const SingleProduct: React.FC = () => {
  const route = useCustomRoute<'SingleProduct'>();
  const product = route.params.product;

  return (
    <SafeAreaView className="flex-1 bg-primary-700 relative">
      <HeaderBasicBar screenName={product.name} />
      <ScrollView className="px-4">
        <Image
          source={{uri: product.url}}
          style={{height: 320, width: 'auto'}}
          className="rounded-lg mt-2"
        />
        <View className="mt-4 gap-4">
          <Text className="text-neutral-50 font-bold text-3xl">
            {product.name}
          </Text>
          <Text className="text-neutral-50 font-medium text-xl">
            {product.manufacturer}
          </Text>
          <Text className="text-neutral-50 text-lg font-medium">
            {product.description}
          </Text>
          <View className="flex-row justify-between">
            <View className="flex-row gap-1.5 items-center">
              <Text className="text-neutral-50 text-3xl font-bold">
                {product.price}
              </Text>
              <Text className="text-neutral-50 text-lg font-medium">
                din / {product.unit}
              </Text>
            </View>
            {product.label && (
              <ProductLabel label={product.label} fullBorder={true} />
            )}
          </View>
        </View>
      </ScrollView>
      <View className="absolute bottom-10 right-10">
        <ProductCartControl product={product} />
      </View>
    </SafeAreaView>
  );
};

export default SingleProduct;
