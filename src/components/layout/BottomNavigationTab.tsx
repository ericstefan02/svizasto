import {Pressable, View} from 'react-native';
import type {BottomNavigationTab} from '../../interfaces';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors.js';
import CustomText from '../common/CustomText';

interface BottomNavigationTabProps {
  tab: BottomNavigationTab;
  isActive: boolean;
  onPress: () => void;
}

const BottomNavigationTabComponent: React.FC<BottomNavigationTabProps> = ({
  tab,
  onPress,
  isActive,
}) => {
  return (
    <Pressable onPress={onPress} className="items-center gap-0.5">
      <View
        className={`px-4 py-2 rounded-full ${
          isActive ? 'bg-suplementary-700' : 'bg-transparent'
        }`}>
        <Ionicons
          color={isActive ? colors.neutral_50 : colors.suplementary_500}
          name={tab.icon}
          size={18}
        />
      </View>
      <CustomText
        className={`text-sm ${
          isActive ? 'text-suplementary-700' : 'text-suplementary-500'
        }`}>
        {tab.text}
      </CustomText>
    </Pressable>
  );
};

export default BottomNavigationTabComponent;
