import {ActivityIndicator, Alert, Pressable, View} from 'react-native';
import type {Address} from '../../interfaces';
import CustomText from '../common/CustomText';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import {useState} from 'react';
import addressServices from '../../services/addressServices';
import useUserStore from '../../stores/useUserStore';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

interface SingleUserAddressProps {
  address: Address;
  wrapperClassName?: string;
}

const SingleUserAddress: React.FC<SingleUserAddressProps> = ({
  address,
  wrapperClassName = '',
}) => {
  const deleteAddressFromStore = useUserStore(state => state.deleteUserAddress);
  const navigation = useCustomNavigation();

  const [loadingDelete, setLoadingDelete] = useState(false);

  const formatAddress = () => {
    const {city, district, street} = address;
    return [city.name, district?.name, street].filter(Boolean).join(', ');
  };

  const deleteAddress = async () => {
    try {
      setLoadingDelete(true);
      await addressServices.deleteAddress(address.id);
      deleteAddressFromStore(address.id);
    } catch (err) {
      console.log('Error while deleting user address', err);
    } finally {
      setLoadingDelete(false);
    }
  };

  const promptDeleteAddress = () => {
    Alert.alert(
      'Upozorenje',
      'Da li ste sigurni da želite da obrišete ovu adresu?',
      [
        {
          text: 'Da',
          onPress: deleteAddress,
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

  return (
    <Pressable className={`${wrapperClassName}`}>
      <View className="flex-row items-center justify-between bg-neutral-100 px-4 min-h-16 rounded-md font-medium gap-3">
        <View className="flex-1">
          <CustomText className="text-suplementary-700">
            {address.label ? address.label : formatAddress()}
          </CustomText>
          {address.label && (
            <CustomText className="text-sm text-suplementary-700">
              ({formatAddress()})
            </CustomText>
          )}
        </View>
        <View className="flex-row gap-2">
          {loadingDelete ? (
            <ActivityIndicator color={colors.suplementary_500} />
          ) : (
            <Pressable
              className="w-8 h-8 bg-suplementary-500 rounded-full items-center justify-center"
              onPress={promptDeleteAddress}>
              <Ionicons
                name="trash-outline"
                color={colors.neutral_50}
                size={18}
              />
            </Pressable>
          )}
          <Pressable
            className="w-8 h-8 bg-suplementary-500 rounded-full items-center justify-center"
            onPress={() => {
              navigation.navigate('AddressCreationScreen', {address});
            }}>
            <Ionicons
              name="create-outline"
              color={colors.neutral_50}
              size={18}
            />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

export default SingleUserAddress;
