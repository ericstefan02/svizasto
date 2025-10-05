import {Alert, ScrollView, View} from 'react-native';
// import {useCustomNavigation} from '../hooks/useCustomNavigation';
import useUserStore from '../stores/useUserStore';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import UserPicture from '../components/User/UserPicture';
import UserSettingsSection from '../components/User/UserSettingsSection';
import {UserSettingsItemType} from '../interfaces';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import userServices from '../services/userServices';
import Toast from 'react-native-toast-message';
import {useLogin} from '../hooks/useLogin';
import CustomText from '../components/common/CustomText';
import UserEditForm from '../components/User/UserEditForm';
import {useState} from 'react';
import UserAddressesModal from '../components/User/UserAddressesModal';

const UserProfile: React.FC = () => {
  const navigation = useCustomNavigation();
  const user = useUserStore(state => state.user);
  const {logoutLocally} = useLogin();

  const [showAddressesModal, setShowAddressesModal] = useState(false);

  const deleteUser = async () => {
    try {
      await userServices.deleteUser(user?.id as string);
      await logoutLocally();
      navigation.navigate('Login');
      Toast.show({
        text1: 'Uspeh',
        text2: 'Uspešno ste deaktivirali nalog',
        type: 'info',
      });
    } catch (err) {
      console.log('Error while deleting user');
      Toast.show({
        text1: 'Greška',
        text2:
          'Žao nam je, došlo je do greške prilikom deaktivacije vašeg naloga, molimo Vas probajte ponovo kasnije',
        type: 'error',
        visibilityTime: 6000,
      });
    }
  };

  const promptDeleteUser = () => {
    Alert.alert(
      'Upozorenje',
      'Ova akcija je nepovratna! Da li ste sigurni da želite da nastavite?',
      [
        {
          text: 'Da',
          onPress: deleteUser,
        },
        {
          text: 'Ne',
          onPress: () => null,
          style: 'cancel',
        },
      ],
      {
        cancelable: true,
      },
    );
  };

  const linkItems: UserSettingsItemType[] = [
    {
      text: 'Istorija porudžbina',
      onPress: () => {
        navigation.navigate('UserOrdersHistory');
      },
    },
    {
      text: 'Adrese',
      onPress: () => {
        setShowAddressesModal(true);
      },
    },
    {
      text: 'Pregled uštede',
      onPress: () => {
        navigation.navigate('UserSavings');
      },
    },
    {
      text: 'Deaktiviraj nalog',
      onPress: promptDeleteUser,
    },
  ];

  const otherLinkItems: UserSettingsItemType[] = [
    {
      text: 'Pravila korišćenja',
      onPress: () => {
        navigation.navigate('TermsOfUse');
      },
    },
    {
      text: 'Politika privatnosti',
      onPress: () => {
        navigation.navigate('PrivacyPolicy');
      },
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar screenName="Moj profil" />
      <ScrollView
        className="bg-neutral-50 rounded-t-3xl"
        showsVerticalScrollIndicator={false}>
        <View className="gap-6 items-center px-6 pt-6 pb-4">
          <UserPicture user={user} disabled={true} size={108} />
          <UserSettingsSection title="Brzi linkovi" items={linkItems} />
          <UserSettingsSection title="Ostali linkovi" items={otherLinkItems} />
          <View className="gap-4 w-full">
            <CustomText className="text-xl font-medium text-suplementary-700">
              Upravljaj profilom
            </CustomText>
            <UserEditForm />
          </View>
        </View>
      </ScrollView>
      <UserAddressesModal
        isVisible={showAddressesModal}
        onClose={() => {
          setShowAddressesModal(false);
        }}
      />
    </SafeAreaView>
  );
};

export default UserProfile;
