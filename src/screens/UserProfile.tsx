import {ScrollView, View} from 'react-native';
// import {useCustomNavigation} from '../hooks/useCustomNavigation';
import useUserStore from '../stores/useUserStore';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import UserPicture from '../components/User/UserPicture';
import UserSettingsSection from '../components/User/UserSettingsSection';
import {UserSettingsItemType} from '../interfaces';
import {useCustomNavigation} from '../hooks/useCustomNavigation';

const UserProfile: React.FC = () => {
  const navigation = useCustomNavigation();
  const user = useUserStore(state => state.user);

  const linkItems: UserSettingsItemType[] = [
    {
      text: 'Istorija porudžbina',
      onPress: () => {
        navigation.navigate('UserOrdersHistory');
      },
    },
    {
      text: 'Kreditne kartice',
    },
    {
      text: 'Adrese',
      onPress: () => {
        navigation.navigate('UserAddressesScreen');
      },
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName="Moj profil" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="gap-6 items-center px-4">
          <UserPicture user={user} disabled={true} size={108} />
          <UserSettingsSection items={linkItems} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UserProfile;
