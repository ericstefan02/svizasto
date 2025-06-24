import {Dimensions, View} from 'react-native';
import {useSharedValue} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import {Manufacturer} from '../../interfaces';
import ManufacturerCard from './ManufacturerCard';

const ManufacturersCarousel: React.FC = () => {
  const progress = useSharedValue<number>(0);

  const width = Dimensions.get('window').width;

  const manufacturers: Manufacturer[] = [
    {
      name: 'Takovo',
      image:
        'https://swisslion-takovo.com/wp-content/uploads/2022/05/swisslion-takovo-logo-500x400-1.webp',
    },
    {
      name: 'Zlatiborac',
      image:
        'https://infomediagroup.rs/wp-content/uploads/2021/10/Zlatiborac.png',
    },
    {
      name: 'Yuhor',
      image:
        'https://yuhor.rs/wp-content/uploads/2024/10/yuhor_logo_2024_home_hero-en.png',
    },
  ];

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
