import {useEffect, useState} from 'react';
import {StyleProp, TextStyle, View} from 'react-native';
import AnimatedNumbers from 'react-native-animated-numbers';
import {colors} from '../../configs/colors.js';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import CustomText from '../common/CustomText';

const UserSavingsCounter: React.FC = () => {
  const [savings, setSavings] = useState<number>(0);

  const wrapperStyle: StyleProp<TextStyle> = {
    fontFamily: 'Poppins',
    fontSize: 50,
    fontWeight: '900',
    color: colors.secondary_500,
  };

  const navigation = useCustomNavigation();

  useEffect(() => {
    navigation.addListener('transitionEnd', () => {
      setSavings(12730);
    });
  }, [navigation]);

  return (
    <View className="bg-primary-800 rounded-lg flex-row items-end justify-center py-6 border border-secondary-500">
      <AnimatedNumbers
        animateToNumber={savings}
        animationDuration={2000}
        includeComma={true}
        fontStyle={wrapperStyle}
      />
      <CustomText className="text-secondary-500 text-2xl font-black mb-7 ml-1">
        RSD
      </CustomText>
    </View>
  );
};

export default UserSavingsCounter;
