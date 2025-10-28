import {Linking, Platform, Pressable, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors.js';
import UserPicture from '../User/UserPicture';
import useCartStore from '../../stores/useCartStore';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import React, {useState} from 'react';
import SideModal from '../common/SideModal';
import useUserStore from '../../stores/useUserStore';
import {SideMenuItemType} from '../../interfaces/index.js';
import SideMenuSection from '../common/SideMenuSection';
import {useLogin} from '../../hooks/useLogin';
import Toast from 'react-native-toast-message';
import CustomText from '../common/CustomText';

const HeaderBar = () => {
  const navigation = useCustomNavigation();

  const productsInCart = useCartStore(state => state.products.length);
  const user = useUserStore(state => state.user);

  const {logout} = useLogin();

  const [isSideModalOpen, setIsSideModalOpen] = useState<boolean>(false);

  const handleLogout = async () => {
    await logout();
    navigation.replace('Login');
  };

  const navigateToUserProfile = () => {
    navigation.navigate('UserProfile');
    setIsSideModalOpen(false);
  };

  const navigateToLogin = () => {
    navigation.navigate('Login');
    setIsSideModalOpen(false);
  };

  const openContactMail = async () => {
    try {
      await Linking.openURL('mailto:svizastodev@gmail.com');
    } catch {
      Toast.show({
        type: 'error',
        text1: 'Greška',
        text2:
          'Nije moguće otvoriti mail aplikaciju. Proverite da li je ispravno podešena.',
      });
    } finally {
      setIsSideModalOpen(false);
    }
  };

  const contactMenuItems: SideMenuItemType[] = [
    {
      text: 'Putem mejla',
      icon: 'mail-outline',
      onPress: openContactMail,
    },
  ];

  const loggedInMenuItems = [
    {
      text: 'Podešavanja',
      icon: 'settings-outline',
      onPress: navigateToUserProfile,
    },
    {
      text: 'Izloguj se',
      icon: 'log-out-outline',
      onPress: handleLogout,
    },
  ];

  const loggedOutMenuItems = [
    {
      text: 'Uloguj se',
      icon: 'log-in-outline',
      onPress: navigateToLogin,
    },
  ];

  const userMenuItems = user?.id ? loggedInMenuItems : loggedOutMenuItems;

  const productsCount = () => {
    if (productsInCart < 10) {
      return productsInCart;
    }
    return '9+';
  };

  return (
    <View className="flex-row items-center w-full h-16 p-4">
      <Pressable
        onPress={() => {
          setIsSideModalOpen(true);
        }}>
        <Ionicons
          name="menu-outline"
          size={24}
          color={colors.suplementary_500}
        />
      </Pressable>
      <View className="flex-row items-center ml-auto gap-4">
        <Pressable
          onPress={() => {
            navigation.navigate('Notifications');
          }}>
          <Ionicons
            name="notifications-outline"
            size={24}
            color={colors.suplementary_500}
          />
        </Pressable>
        <Pressable
          className="relative"
          onPress={() => {
            navigation.navigate('Cart');
          }}>
          <Ionicons
            name="cart-outline"
            size={24}
            color={colors.suplementary_500}
          />
          {!!productsInCart && (
            <View className="absolute bg-suplementary-500  -top-1 -right-2 items-center justify-center rounded-full h-5 w-5">
              <CustomText
                className={`text-suplementary-100 ${
                  Platform.OS === 'android' && 'leading-tight'
                } font-bold text-xs`}>
                {productsCount()}
              </CustomText>
            </View>
          )}
        </Pressable>
        <UserPicture user={user} />
      </View>
      <SideModal
        isOpen={isSideModalOpen}
        onClose={() => setIsSideModalOpen(false)}>
        <View className="gap-4">
          <SideMenuSection
            title="Kontakt"
            items={contactMenuItems}
            onClose={() => setIsSideModalOpen(false)}
          />

          <React.Fragment>
            <View className="h-px w-full bg-suplementary-200" />
            <SideMenuSection title="Moj profil" items={userMenuItems} />
          </React.Fragment>
        </View>
      </SideModal>
    </View>
  );
};

export default HeaderBar;
