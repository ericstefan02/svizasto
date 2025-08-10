import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../components/layout/HeaderBar';
import BottomNavigationBar from '../components/layout/BottomNavigationBar';
import TitleText from '../components/common/TitleText';
import {ScrollView, View} from 'react-native';
import SponsoredOffersCarousel from '../components/offers/SponsoredOffersCarousel';
import UserSavingsCounter from '../components/User/UserSavingsCounter';
import TrendingProductsCarousel from '../components/products/TrendingProductsCarousel';
import {useBackPressExit} from '../hooks/useBackPressExit';

const Home: React.FC = () => {
  useBackPressExit();

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBar />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TitleText text="Izdvajamo ponudu" className="px-4" />
        <SponsoredOffersCarousel />
        <View className="gap-4 px-4">
          <TitleText text="Mesečna ušteda" />
          <UserSavingsCounter />
          <TitleText text="Trenutno najtraženije" />
        </View>
        <TrendingProductsCarousel />
      </ScrollView>
      <BottomNavigationBar activeTab="Home" />
    </SafeAreaView>
  );
};

export default Home;
