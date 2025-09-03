import {Pressable} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import {UserSettingsItemType} from '../../interfaces';
import CustomText from '../common/CustomText';

interface UserSettingsItemProps {
  settingsItem: UserSettingsItemType;
}

const UserSettingsItem: React.FC<UserSettingsItemProps> = ({settingsItem}) => {
  return (
    <Pressable
      className="w-full h-10 items-center flex-row justify-between"
      onPress={settingsItem.onPress}>
      <CustomText className="text-suplementary-500 font-medium text-lg">
        {settingsItem.text}
      </CustomText>
      <Ionicons
        name={settingsItem.icon || 'chevron-forward-outline'}
        color={colors.suplementary_500}
        size={20}
      />
    </Pressable>
  );
};

export default UserSettingsItem;
