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
            text="Dobro došli!"
            className="px-6"
            textClassName="text-lg text-suplementary-500 font-bold"
          />
          <CustomText className="font-medium text-suplementary-700 px-6 text-lg">
            Ovde hrana ima smisao. Kupujete direktno od onih koji je stvaraju -{' '}
            <CustomText className="font-bold">
              bez marže i posrednika
            </CustomText>
            . Plaćate manje, jedete bolje i podržavate pravu stvar. Ovo je više
            od kupovine.{'\n'}
            <CustomText className="font-bold">
              Ovo je Jedni za druge - Hrana za sve.
            </CustomText>
          </CustomText>
          <TitleText
            text="Ko smo mi?"
            className="px-6"
            textClassName="text-lg text-suplementary-500 font-bold"
          />
          <CustomText className="px-6 font-medium text-suplementary-700 text-lg">
            Mi smo <CustomText className="font-bold">Svi Za Sto</CustomText> -
            zajednica koja veruje da kvalitetna hrana treba da bude dostupna
            svima. Naš projekat{' '}
            <CustomText className="font-bold">
              „Jedni za druge - Hrana za sve“
            </CustomText>{' '}
            povezuje ljude, smanjuje troškove i omogućava kupovinu domaće hrane
            po realnim cenama. Naša aplikacija je jednostavan način da kupujete
            pametno i sa svrhom - uz zdraviju ishranu, jaču zajednicu i
            solidarnost za sve nas.
          </CustomText>
          <TitleText
            text="Članovi zajednice"
            className="px-6 mt-2"
            textClassName="text-lg text-suplementary-500 font-bold"
          />
          <OrganizationsCarousel organizations={organizations} />
          <TitleText
            text="Dobavljači saradnici"
            className="px-6"
            textClassName="text-lg text-suplementary-500 font-bold"
          />
          <ManufacturersCarousel manufacturers={premiumManufacturers} />
        </View>
      </ScrollView>
      <BottomNavigationBar activeTab="Community" />
    </SafeAreaView>
  );
};

export default Community;
