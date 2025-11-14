import {Linking, Platform, View} from 'react-native';
import CustomText from '../common/CustomText';
import CustomModal from '../common/CustomModal';
import AppNavigator from '../../navigation/AppNavigator';
import appVersionServices from '../../services/appVersionServices';
import useCommonStore from '../../stores/useCommonStore';
import DeviceInfo from 'react-native-device-info';
import Ionicon from 'react-native-vector-icons/Ionicons';
import {useEffect, useState} from 'react';
import ForceUpdateScreen from '../../screens/ForceUpdateScreen';
import {AppVersionType} from '../../interfaces';
import Button from '../common/Button';
import {colors} from '../../configs/colors';

const AppVersionHandler = () => {
  const setShowBootSplashScreen = useCommonStore(
    state => state.setShowBootSplashScreen,
  );
  const [loading, setLoading] = useState(true);
  const [mandatoryVersion, setMandatoryVersion] =
    useState<AppVersionType | null>(null);
  const [availableVersion, setAvailableVersion] =
    useState<AppVersionType | null>(null);

  useEffect(() => {
    const compareVersions = (
      versionFromServer: string | undefined,
      userAppVersion: string,
    ) => {
      if (!versionFromServer) {
        return -1;
      }
      const partsA = versionFromServer.split('.').map(Number);
      const partsB = userAppVersion.split('.').map(Number);

      for (let i = 0; i < Math.max(partsA.length, partsB.length); i++) {
        const a = partsA[i] || 0;
        const b = partsB[i] || 0;

        if (a > b) {
          return 1; // Server verzija je novija od korisnikove
        }
        if (b > a) {
          return -1; // Korisnikova verzija je novija od serverske ( svakako nemoguće )
        }
      }

      return 0; // Verzije su iste
    };

    const getAppVersions = async () => {
      try {
        const response = await appVersionServices.getAppVersions();
        console.log('App versions fetched:', response);
        return response;
      } catch (err) {
        console.log('Error while fetching app versions', err);
      }
    };

    const handleAppVersions = async () => {
      try {
        const appVersions = await getAppVersions();
        if (appVersions) {
          const platformToCheck =
            Platform.OS === 'android' ? appVersions.android : appVersions.ios;
          const currentVersion = DeviceInfo.getVersion();
          const compareMandatoryResult = compareVersions(
            platformToCheck.mandatory?.minVersion,
            currentVersion,
          );
          if (compareMandatoryResult > 0) {
            setShowBootSplashScreen(true);
            setMandatoryVersion(platformToCheck.mandatory);
            return;
          }
          const compareRegularResult = compareVersions(
            platformToCheck.latest?.minVersion,
            currentVersion,
          );
          if (compareRegularResult > 0) {
            setAvailableVersion(platformToCheck.latest);
            return;
          }
        }
      } catch (err) {
        console.log('Error while handling app versions', err);
      } finally {
        setLoading(false);
      }
    };

    handleAppVersions();
  }, [setShowBootSplashScreen]);

  const navigateToStoreScreen = async (version: AppVersionType) => {
    await Linking.openURL(version.storeUrl);
  };

  if (loading) {
    return null;
  }

  if (mandatoryVersion && !loading) {
    return <ForceUpdateScreen appVersion={mandatoryVersion} />;
  }

  return (
    <>
      <AppNavigator />
      <CustomModal
        isVisible={!!availableVersion}
        centeredContent={true}
        onClose={() => {
          setAvailableVersion(null);
        }}>
        <View className="gap-4">
          <Ionicon
            name="cloud-download-outline"
            className="mx-auto"
            color={colors.suplementary_500}
            size={48}
          />
          <CustomText className="text-center text-lg font-medium text-suplementary-700">
            Poštovani, dostupna je nova verzija aplikacije, preuzmite je radi
            najboljeg korisničkog iskustva
          </CustomText>
          <Button
            text="Preuzmi ažuriranje"
            textSize="text-lg"
            rounded="rounded-md"
            paddingVertical="py-5"
            stretched={true}
            onPress={() =>
              navigateToStoreScreen(availableVersion as AppVersionType)
            }
          />
          <Button
            text="Preuzmi kasnije"
            type="outlined"
            textSize="text-lg"
            rounded="rounded-md"
            paddingVertical="py-5"
            stretched={true}
            onPress={() => setAvailableVersion(null)}
          />
        </View>
      </CustomModal>
    </>
  );
};

export default AppVersionHandler;
