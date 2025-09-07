import {Dimensions, StyleSheet, View} from 'react-native';
import {useSharedValue} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import {Product} from '../../interfaces';
import TrendingProduct from './TrendingProduct';
import useProductsStore from '../../stores/useProductsStore';

const SponsoredOffersCarousel: React.FC = () => {
  const progress = useSharedValue<number>(0);

  const trendingProducts = useProductsStore(state => state.trendingProducts);
  const width = Dimensions.get('window').width;

  const renderItem = ({item}: {item: Product}) => {
    return <TrendingProduct product={item} />;
  };

  return (
    <View>
      <Carousel
        autoPlayInterval={2000}
        data={trendingProducts}
        height={200}
        loop={true}
        pagingEnabled={true}
        snapEnabled={true}
        width={width * 0.75}
        style={styles.carousel}
        onProgressChange={progress}
        onConfigurePanGesture={gestureChain =>
          gestureChain.activeOffsetX([-20, 20])
        }
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  carousel: {
    width: '100%',
  },
});

export default SponsoredOffersCarousel;
