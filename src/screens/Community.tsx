/* eslint-disable react-native/no-inline-styles */
import {Image, ScrollView, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../components/layout/HeaderBar';
import BottomNavigationBar from '../components/layout/BottomNavigationBar';
import TitleText from '../components/common/TitleText';
import OrganizationsCarousel from '../components/organizations/OrganizationsCarousel';
import ManufacturersCarousel from '../components/manufacturers/ManufacturersCarousel';
import useOrganizationsStore from '../stores/useOrganizationsStore';
import useManufacturersStore from '../stores/useManufacturersStore';
import CustomText from '../components/common/CustomText';

const Community: React.FC = () => {
  const organizations = useOrganizationsStore(state => state.organizations);
  const premiumManufacturers = useManufacturersStore(
    state => state.premiumManufacturers,
  );

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBar />
      <ScrollView
        className="bg-neutral-50 rounded-t-3xl"
        showsVerticalScrollIndicator={false}>
        <View className="gap-4 pt-6">
          <Image
            source={require('../assets/img/logoTextHorizontal.png')}
            style={{height: 110, width: '100%'}}
            resizeMode="contain"
            className="mx-auto my-4"
          />
          <TitleText
            text="Ko smo mi?"
            className="px-6"
            textClassName="text-lg text-suplementary-500"
          />
          <CustomText className="font-medium text-suplementary-700 px-6 text-lg">
            U svetu promenljivih cena, mi verujemo u{' '}
            <CustomText className="font-bold">
              zajedništvo i podršku.
            </CustomText>
          </CustomText>
          <CustomText className="px-6 font-medium text-suplementary-700 text-lg">
            Nismo samo dostava hrane. Mi smo vaš{' '}
            <CustomText className="font-bold">saveznik u kuhinji</CustomText> ,
            produžena ruka vašeg sindikata i udruženja. Naša misija je da vam
            donesemo kvalitetne obroke,{' '}
            <CustomText className="font-bold"> bez marže na hranu</CustomText> .
            Verujemo da zarada ne treba da stoji između vas i tanjira punog
            ukusa.
          </CustomText>
          <CustomText className="px-6 font-medium text-suplementary-700 text-lg">
            <CustomText className="font-bold">
              Mi smo vaši, baš kao što ste vi naši.
            </CustomText>{' '}
            Izgrađeni smo na poverenju i želji da vam olakšamo svakodnevicu.
            Svaki zalogaj kroz našu aplikaciju jača zajednicu i podržava domaće
            proizvođače.
          </CustomText>
          <CustomText className="px-6 font-medium text-suplementary-700 text-lg">
            Pridružite nam se za stolom. Jer,{' '}
            <CustomText className="font-bold">
              {' '}
              jedni za druge, hrana za sve!
            </CustomText>
          </CustomText>
          <TitleText
            text="Članovi zajednice"
            className="px-6 mt-2"
            textClassName="text-lg text-suplementary-500"
          />
          <OrganizationsCarousel organizations={organizations} />
          <TitleText
            text="Dobavljači saradnici"
            className="px-6"
            textClassName="text-lg text-suplementary-500"
          />
          <ManufacturersCarousel manufacturers={premiumManufacturers} />
        </View>
      </ScrollView>
      <BottomNavigationBar activeTab="Community" />
    </SafeAreaView>
  );
};

export default Community;
