import {useEffect, useState} from 'react';
import {StyleProp, TextStyle, View} from 'react-native';
import AnimatedNumbers from 'react-native-animated-numbers';
import {colors} from '../../configs/colors.js';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import CustomText from '../common/CustomText';
import userServices from '../../services/userServices';
import useUserStore from '../../stores/useUserStore';

const UserSavingsCounter: React.FC = () => {
  const [savings, setSavings] = useState<number>(0);
  const user = useUserStore(state => state.user);

  const wrapperStyle: StyleProp<TextStyle> = {
    fontFamily: 'Poppins',
    fontSize: 50,
    fontWeight: '900',
    color: colors.neutral_50,
  };

  const navigation = useCustomNavigation();

  useEffect(() => {
    const getMonthlySavings = async (userId: string) => {
      try {
        const response = await userServices.getMonthlySavings(userId);
        if (typeof response === 'number') {
          setSavings(response);
        }
      } catch (error) {
        console.error('Error fetching monthly savings:', error);
        setSavings(0);
      }
    };

    const focusListener = navigation.addListener('focus', () => {
      if (user?.id) {
        getMonthlySavings(user.id);
      }
    });

    return () => {
      focusListener();
    };
  }, [navigation, user?.id]);

  return (
    <View className="bg-suplementary-500 rounded-xl flex-row items-center justify-center py-6 border border-suplementary-500">
      <AnimatedNumbers
        animateToNumber={savings}
        animationDuration={2000}
        includeComma={true}
        fontStyle={wrapperStyle}
      />
      <CustomText className="text-neutral-50 text-2xl font-black mt-2 ml-1">
        RSD
      </CustomText>
    </View>
  );
};

export default UserSavingsCounter;
