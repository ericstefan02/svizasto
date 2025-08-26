import {View} from 'react-native';
import {UserSettingsItemType} from '../../interfaces';
import UserSettingsItem from './UserSettingsItem';
import React from 'react';
import CustomText from '../common/CustomText';

interface UserSettingsSectionProps {
  items: UserSettingsItemType[];
  title?: string;
}

const UserSettingsSection: React.FC<UserSettingsSectionProps> = ({
  items,
  title,
}) => {
  return (
    <View className="w-full gap-4">
      {!!title && (
        <CustomText className="text-neutral-50 font-medium text-xl leading-tight">
          {' '}
          Brzi linkovi{' '}
        </CustomText>
      )}
      <View className="w-full p-4 border border-secondary-500/30 rounded-xl gap-2">
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <UserSettingsItem settingsItem={item} />
            {index < items.length - 1 && (
              <View className="w-full h-px bg-secondary-500/30" />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

export default UserSettingsSection;
