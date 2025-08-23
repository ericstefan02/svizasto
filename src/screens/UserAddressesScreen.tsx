import {SafeAreaView} from 'react-native-safe-area-context';
import {useUserAddresses} from '../hooks/useUserAddresses';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {ScrollView, View} from 'react-native';
import React from 'react';
import BottomFixedButton from '../components/common/BottomFixedButton';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import {formatUserAddress} from '../utils';
import CustomText from '../components/common/CustomText';

const UserAddressesScreen: React.FC = () => {
  const navigation = useCustomNavigation();
  const userAddresses = useUserAddresses();

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName="Moje adrese" />
      <ScrollView>
        <View className="gap-4 px-4">
          {userAddresses.map((u, index) => (
            <React.Fragment key={u.id}>
              <View className="p-4 rounded-lg bg-primary-800">
                <CustomText className="font-medium text-secondary-500">
                  {formatUserAddress(u)}
                </CustomText>
              </View>
              {index !== userAddresses.length - 1 && (
                <View className="w-full h-px bg-secondary-500/30" />
              )}
            </React.Fragment>
          ))}
        </View>
      </ScrollView>
      <BottomFixedButton
        text="Dodaj novu adresu"
        onPress={() => {
          navigation.navigate('AddressCreationScreen');
        }}
      />
    </SafeAreaView>
  );
};

export default UserAddressesScreen;
