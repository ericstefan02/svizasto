import {View} from 'react-native';
import useCommonStore from '../../stores/useCommonStore';
import CustomModal from './CustomModal';
import CustomText from './CustomText';
import RNRestart from 'react-native-restart';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Button from './Button';
import {colors} from '../../configs/colors';

const NetworkErrorModal = () => {
  const showModal = useCommonStore(state => state.showNetworkErrorModal);
  const setShowModal = useCommonStore(state => state.setShowNetworkErrorModal);

  return (
    <CustomModal
      isVisible={showModal}
      onClose={() => {
        setShowModal(false);
      }}
      centeredContent={true}>
      <View className="gap-4">
        <Ionicons
          name="wifi-outline"
          className="mx-auto"
          size={48}
          color={colors.error_rose}
        />
        <CustomText className="text-center text-suplementary-700">
          Izgleda da imate problema sa mrežom. Proverite internet konekciju i
          pokušajte ponovo ili restartujte aplikaciju
        </CustomText>
        <Button
          text="Restartuj aplikaciju"
          textSize="text-lg"
          rounded="rounded-md"
          paddingVertical="py-5"
          stretched={true}
          onPress={() => {
            RNRestart.restart();
          }}
        />
      </View>
    </CustomModal>
  );
};

export default NetworkErrorModal;
