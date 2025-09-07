import {ScrollView, View} from 'react-native';
import useProductsStore from '../../stores/useProductsStore';
import TrendingProduct from './TrendingProduct';

const TrendingProductsScrollView = () => {
  const trendingProducts = useProductsStore(state => state.trendingProducts);

  return (
    <ScrollView
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      scrollEventThrottle={16}>
      <View className="flex-row items-center gap-4 px-4">
        {trendingProducts.map(p => (
          <TrendingProduct product={p} key={p.id} />
        ))}
      </View>
    </ScrollView>
  );
};

export default TrendingProductsScrollView;
