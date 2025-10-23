import {FlatList, ListRenderItem, Platform, View} from 'react-native';
import CustomModal from '../common/CustomModal';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Button from '../common/Button';
import {useUserAddresses} from '../../hooks/useUserAddresses';
import CustomText from '../common/CustomText';
import {colors} from '../../configs/colors';
import SingleUserAddress from './SingleUserAddress';
import {Address} from '../../interfaces';
import {useCallback} from 'react';

interface UserAddressesModalProps {
  isVisible: boolean;
  onClose: () => void;
}

const UserAddressesModal: React.FC<UserAddressesModalProps> = ({
  isVisible,
  onClose,
}) => {
  const navigation = useCustomNavigation();
  const {addresses} = useUserAddresses();

  const renderAddressItem: ListRenderItem<Address> = useCallback(
    ({item, index}) => {
      return (
        <SingleUserAddress
          address={item}
          wrapperClassName={index ? 'mt-4' : ''}
        />
      );
    },
    [],
  );

  const renderListEmpty = () => {
    return (
      <View className="items-center justify-center gap-4 my-10">
        <Ionicons
          name="location-outline"
          size={48}
          color={colors.suplementary_700}
        />
        <CustomText className="font-medium text-lg text-suplementary-700">
          Nemate sačuvanih adresa
        </CustomText>
      </View>
    );
  };

  return (
    <CustomModal isVisible={isVisible} onClose={onClose}>
      <FlatList
        data={addresses}
        className="mb-4"
        renderItem={renderAddressItem}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerClassName={addresses.length ? '' : 'my-auto'}
        ListEmptyComponent={renderListEmpty}
      />
      <Button
        text="Dodajte adresu"
        textSize="text-lg"
        rounded="rounded-md"
        paddingVertical="py-5"
        stretched={true}
        onPress={() => {
          navigation.navigate('AddressCreationScreen');
          // Trebalo bi da mora samo na IOS-u
          if (Platform.OS === 'ios') {
            onClose();
          }
        }}
      />
    </CustomModal>
  );
};

export default UserAddressesModal;
