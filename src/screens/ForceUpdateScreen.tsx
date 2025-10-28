import {SafeAreaView} from 'react-native-safe-area-context';
import CustomText from '../components/common/CustomText';
import {AppVersionType} from '../interfaces';
import {Linking, View} from 'react-native';
import Ionicon from 'react-native-vector-icons/Ionicons';
import {colors} from '../configs/colors';
import Button from '../components/common/Button';

interface ForceUpdateScreenProps {
  appVersion: AppVersionType;
}

const ForceUpdateScreen: React.FC<ForceUpdateScreenProps> = ({appVersion}) => {
  const navigateToStoreScreen = async (version: AppVersionType) => {
    await Linking.openURL(version.storeUrl);
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <View className="flex-1 items-center justify-center gap-6 px-6">
        <Ionicon
          name="cloud-download-outline"
          size={72}
          color={colors.suplementary_500}
        />
        <CustomText className="text-xl font-medium text-suplementary-700 text-center">
          Poštovani, dostupno je novo ažuriranje koje je neophodno za pouzdan
          rad aplikacije. Molimo Vas da ga preuzmete kako biste mogli da
          nastavite sa korišćenjem aplikacije
        </CustomText>
        <Button
          text="Preuzmi ažuriranje"
          textSize="text-lg"
          rounded="rounded-md"
          paddingVertical="py-5"
          stretched={true}
          onPress={() => navigateToStoreScreen(appVersion)}
        />
      </View>
    </SafeAreaView>
  );
};

export default ForceUpdateScreen;
