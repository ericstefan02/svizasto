import {useEffect, useState} from 'react';
import {StyleProp, Text, TextStyle, View} from 'react-native';
import AnimatedNumbers from 'react-native-animated-numbers';
import {colors} from '../../configs/colors.js';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

const UserSavingsCounter: React.FC = () => {
  const [savings, setSavings] = useState<number>(0);

  const wrapperStyle: StyleProp<TextStyle> = {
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
      <Text className="text-secondary-500 text-2xl font-black mb-2 ml-1">
        din
      </Text>
    </View>
  );
};

export default UserSavingsCounter;
