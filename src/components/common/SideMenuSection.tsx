import {Pressable, View} from 'react-native';
import {SideMenuItemType} from '../../interfaces';
import TitleText from './TitleText';
import SideMenuItem from './SideMenuItem';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';

interface SideMenuSectionProps {
  title: string;
  items: SideMenuItemType[];
  onClose?: () => void;
}

const SideMenuSection: React.FC<SideMenuSectionProps> = ({
  title,
  items,
  onClose,
}) => {
  return (
    <View className="gap-6">
      <View className="flex-row items-center justify-between">
        <TitleText text={title} />
        {onClose && (
          <Pressable onPress={onClose}>
            <Ionicons
              name="close-outline"
              size={20}
              color={colors.suplementary_500}
            />
          </Pressable>
        )}
      </View>
      {items.map((item, index) => (
        <SideMenuItem item={item} key={index} />
      ))}
    </View>
  );
};

export default SideMenuSection;
