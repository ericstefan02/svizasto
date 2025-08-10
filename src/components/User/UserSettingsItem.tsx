import {Pressable, Text} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import {UserSettingsItemType} from '../../interfaces';

interface UserSettingsItemProps {
  settingsItem: UserSettingsItemType;
}

const UserSettingsItem: React.FC<UserSettingsItemProps> = ({settingsItem}) => {
  return (
    <Pressable
      className="w-full h-10 items-center flex-row justify-between"
      onPress={settingsItem.onPress}>
      <Text className="text-secondary-500 font-medium text-lg">
        {settingsItem.text}
      </Text>
      <Ionicons
        name={settingsItem.icon || 'chevron-forward-outline'}
        color={colors.secondary_500}
        size={20}
      />
    </Pressable>
  );
};

export default UserSettingsItem;
