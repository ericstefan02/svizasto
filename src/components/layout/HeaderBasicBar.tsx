/* eslint-disable react-native/no-inline-styles */
import {Image, Pressable, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import {colors} from '../../configs/colors.js';
import CustomText from '../common/CustomText';

interface HeaderBasicBarProps {
  screenName: string;
}

const HeaderBasicBar: React.FC<HeaderBasicBarProps> = ({screenName}) => {
  const navigation = useCustomNavigation();

  const handleBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('Home');
    }
  };

  return (
    <View className="flex-row items-center w-full h-16 p-4 justify-between">
      <Pressable
        onPress={handleBackPress}
        className="flex-row items-center gap-1 flex-1"
        hitSlop={4}>
        <Ionicons
          name="arrow-back-outline"
          size={24}
          color={colors.suplementary_500}
        />
        <CustomText
          className="text-suplementary-500 font-medium leading-tight flex-1 pr-2"
          numberOfLines={1}>
          {screenName}
        </CustomText>
      </Pressable>
      <Pressable
        onPress={() => {
          navigation.navigate('Home');
        }}>
        <Image
          source={require('../../assets/img/logoLight.png')}
          style={{resizeMode: 'contain', width: 34}}
        />
      </Pressable>
    </View>
  );
};

export default HeaderBasicBar;
