import {Dimensions, View} from 'react-native';
import {useSharedValue} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import {Product} from '../../interfaces';
import TrendingProduct from './TrendingProduct';

const SponsoredOffersCarousel: React.FC = () => {
  const progress = useSharedValue<number>(0);

  //   TODO: dohvatanje trending proizvoda
  const trendingProducts: Product[] = [
    {
      name: 'Pršuta',
      manufacturer: 'Yuhor',
      price: 720,
    },
    {
      name: 'Čajna',
      manufacturer: 'Zlatiborac',
      price: 560,
    },
    {
      name: 'Kisela pavlaka',
      manufacturer: 'Moja kravica',
      price: 60,
    },
  ];
  const width = Dimensions.get('window').width;

  const renderItem = ({item}: any) => {
    return <TrendingProduct product={item} />;
  };

  return (
    <View className="my-4">
      <Carousel
        autoPlayInterval={2000}
        data={trendingProducts}
        height={298}
        loop={true}
        pagingEnabled={true}
        snapEnabled={true}
        width={width}
        style={{width: width}}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 50,
        }}
        onProgressChange={progress}
        onConfigurePanGesture={gestureChain =>
          gestureChain.activeOffsetX([-20, 20])
        }
        renderItem={renderItem}
      />
    </View>
  );
};

export default SponsoredOffersCarousel;
