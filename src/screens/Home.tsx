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
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBar />
      <ScrollView
        className="bg-neutral-50 rounded-t-3xl"
        showsVerticalScrollIndicator={false}>
        <View className="gap-6 pt-6">
          <View>
            <TitleText text="Izdvajamo ponudu" className="px-4" />
            <SponsoredOffersCarousel />
          </View>
          <View className="gap-4 px-4 mb-3">
            <TitleText text="Mesečna ušteda" />
            <UserSavingsCounter />
          </View>
          <View>
            <TitleText text="Trenutno najtraženije" className="px-4" />
            <TrendingProductsCarousel />
          </View>
        </View>
      </ScrollView>
      <BottomNavigationBar activeTab="Home" />
    </SafeAreaView>
  );
};

export default Home;
