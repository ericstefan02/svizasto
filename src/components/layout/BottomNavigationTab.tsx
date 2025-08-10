import {Pressable, Text, View} from 'react-native';
import type {BottomNavigationTab} from '../../interfaces';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors.js';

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
          isActive ? 'bg-secondary-800' : 'bg-transparent'
        }`}>
        <Ionicons
          color={isActive ? colors.neutral_50 : colors.secondary_500}
          name={tab.icon}
          size={18}
        />
      </View>
      <Text
        className={`text-sm ${
          isActive ? 'text-neutral-50' : 'text-secondary-500'
        }`}>
        {tab.text}
      </Text>
    </Pressable>
  );
};

export default BottomNavigationTabComponent;
