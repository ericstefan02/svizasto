import {Dimensions, View} from 'react-native';
import {useSharedValue} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import {Manufacturer} from '../../interfaces';
import ManufacturerCard from './ManufacturerCard';

interface ManufacturersCarouselProps {
  manufacturers: Manufacturer[];
}

const ManufacturersCarousel: React.FC<ManufacturersCarouselProps> = ({
  manufacturers,
}) => {
  const progress = useSharedValue<number>(0);

  const width = Dimensions.get('window').width;

  const renderItem = ({item}: any) => {
    return <ManufacturerCard manufacturer={item} />;
  };

  return (
    <View className="-mt-2">
      <Carousel
        autoPlayInterval={2000}
        data={manufacturers}
        height={232}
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

export default ManufacturersCarousel;
