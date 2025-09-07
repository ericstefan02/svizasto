import {Dimensions, View} from 'react-native';
import {useSharedValue} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import SponsoredOffer from './SponsoredOffer';
import useOffersStore from '../../stores/useOffersStore';
import {Offer} from '../../interfaces';

const SponsoredOffersCarousel: React.FC = () => {
  const progress = useSharedValue<number>(0);
  const premiumOffers = useOffersStore(state => state.premiumOffers);

  const width = Dimensions.get('window').width;

  const originalWidth = 1320;
  const originalHeight = 540;
  const bannerAspectRatio = originalHeight / originalWidth;

  const calculatedHeight = width * bannerAspectRatio; // Ovde se dešava magija

  const renderItem = ({item}: {item: Offer}) => {
    return <SponsoredOffer offer={item} />;
  };

  return (
    <View className="-mb-3">
      <Carousel
        autoPlayInterval={4500}
        autoPlay={true}
        data={premiumOffers}
        height={calculatedHeight}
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
