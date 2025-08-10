import {Pressable, Text} from 'react-native';
import {SideMenuItemType} from '../../interfaces';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';

interface SideMenuItemProps {
  item: SideMenuItemType;
}

const SideMenuItem: React.FC<SideMenuItemProps> = ({item}) => {
  return (
    <Pressable
      onPress={item.onPress}
      className="flex-row items-center gap-2 px-2">
      <Ionicons name={item.icon} color={colors.neutral_50} />
      <Text className="font-medium text-neutral-50">{item.text}</Text>
    </Pressable>
  );
};

export default SideMenuItem;
