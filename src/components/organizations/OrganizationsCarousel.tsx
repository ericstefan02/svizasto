import {Dimensions, View} from 'react-native';
import {useSharedValue} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';
import OrganizationCard from './OrganizationCard';
import {Organization} from '../../interfaces';

const OrganizationsCarousel: React.FC = () => {
  const progress = useSharedValue<number>(0);

  const width = Dimensions.get('window').width;

  const organizations: Organization[] = [
    {
      name: 'Udruženje penzionerski servis',
      image: require('../../assets/img/penzosi.png'),
    },
    {
      name: 'Nezavisni sindikat policije',
      image: require('../../assets/img/nsp.png'),
    },
    {
      name: 'Policijski sindikat Srbije',
      image: require('../../assets/img/pss.png'),
    },
  ];

  const renderItem = ({item}: any) => {
    return <OrganizationCard organization={item} />;
  };

  return (
    <View className="-my-2">
      <Carousel
        autoPlayInterval={2000}
        data={organizations}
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

export default OrganizationsCarousel;
