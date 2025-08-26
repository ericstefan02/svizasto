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
        className="flex-row items-center gap-1 flex-1">
        <Ionicons
          name="arrow-back-outline"
          size={24}
          color={colors.secondary_500}
        />
        <CustomText
          className="text-secondary-500 leading-tight flex-1"
          numberOfLines={1}>
          {screenName}
        </CustomText>
      </Pressable>
      <Pressable
        onPress={() => {
          navigation.navigate('Home');
        }}>
        <Image
          source={require('../../assets/img/foodAppLogo.png')}
          style={{height: 42, width: 42}}
        />
      </Pressable>
    </View>
  );
};

export default HeaderBasicBar;
