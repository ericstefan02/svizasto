import {Pressable} from 'react-native';
import {SideMenuItemType} from '../../interfaces';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import CustomText from './CustomText';

interface SideMenuItemProps {
  item: SideMenuItemType;
}

const SideMenuItem: React.FC<SideMenuItemProps> = ({item}) => {
  return (
    <Pressable
      onPress={item.onPress}
      className="flex-row items-center gap-3 px-2">
      <Ionicons name={item.icon} color={colors.suplementary_500} size={20} />
      <CustomText className="font-medium text-suplementary-500 leading-tight">
        {item.text}
      </CustomText>
    </Pressable>
  );
};

export default SideMenuItem;
