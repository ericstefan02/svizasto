/* eslint-disable react-native/no-inline-styles */
import {Image, ScrollView, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../components/layout/HeaderBar';
import BottomNavigationBar from '../components/layout/BottomNavigationBar';
import TitleText from '../components/common/TitleText';
import OrganizationsCarousel from '../components/organizations/OrganizationsCarousel';
import ManufacturersCarousel from '../components/manufacturers/ManufacturersCarousel';
import useOrganizationsStore from '../stores/useOrganizationsStore';
import useManufacturersStore from '../stores/useManufacturersStore';

const Community: React.FC = () => {
  const organizations = useOrganizationsStore(state => state.organizations);
  const premiumManufacturers = useManufacturersStore(
    state => state.premiumManufacturers,
  );

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBar />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="gap-4">
          <Image
            source={require('../assets/img/foodAppLogo.png')}
            style={{height: 100, width: 100}}
            className="mx-auto"
          />
          <TitleText text="Ko smo mi?" className="px-4" />
          <Text className="font-medium text-neutral-50 px-4 text-lg">
            U svetu promenljivih cena, mi verujemo u{' '}
            <Text className="font-bold">zajedništvo i podršku.</Text>
          </Text>
          <Text className="px-4 font-medium text-neutral-50 text-lg">
            Nismo samo dostava hrane. Mi smo vaš{' '}
            <Text className="font-bold">saveznik u kuhinji</Text> , produžena
            ruka vašeg sindikata i udruženja. Naša misija je da vam donesemo
            kvalitetne obroke,{' '}
            <Text className="font-bold"> bez marže na hranu</Text> . Verujemo da
            zarada ne treba da stoji između vas i tanjira punog ukusa.
          </Text>
          <Text className="px-4 font-medium text-neutral-50 text-lg">
            <Text className="font-bold">
              Mi smo vaši, baš kao što ste vi naši.
            </Text>{' '}
            Izgrađeni smo na poverenju i želji da vam olakšamo svakodnevicu.
            Svaki zalogaj kroz našu aplikaciju jača zajednicu i podržava domaće
            proizvođače.
          </Text>
          <Text className="px-4 font-medium text-neutral-50 text-lg">
            Pridružite nam se za stolom. Jer,{' '}
            <Text className="font-bold"> jedni za druge, hrana za sve!</Text>
          </Text>
          <TitleText text="Članovi zajednice" className="px-4 mt-2" />
          <OrganizationsCarousel organizations={organizations} />
          <TitleText text="Dobavljači saradnici" className="px-4" />
          <ManufacturersCarousel manufacturers={premiumManufacturers} />
        </View>
      </ScrollView>
      <BottomNavigationBar activeTab="Community" />
    </SafeAreaView>
  );
};

export default Community;
