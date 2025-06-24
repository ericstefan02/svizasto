import {Dimensions, View} from 'react-native';
import {useSharedValue} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import SponsoredOffer from './SponsoredOffer';

const SponsoredOffersCarousel: React.FC = () => {
  const progress = useSharedValue<number>(0);

  //   TODO: dohvatanje ponuda
  const offers = [1, 2, 3];
  const width = Dimensions.get('window').width;

  const renderItem = ({item}: any) => {
    return <SponsoredOffer offer={item} />;
  };

  return (
    <View className="my-4">
      <Carousel
        autoPlayInterval={2000}
        data={offers}
        height={258}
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
