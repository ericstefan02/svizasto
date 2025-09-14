import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../components/layout/HeaderBar';
import BottomNavigationBar from '../components/layout/BottomNavigationBar';
import TitleText from '../components/common/TitleText';
import {Pressable, ScrollView, View} from 'react-native';
import SponsoredOffersCarousel from '../components/offers/SponsoredOffersCarousel';
import UserSavingsCounter from '../components/User/UserSavingsCounter';
import {useBackPressExit} from '../hooks/useBackPressExit';
import TrendingProductsScrollView from '../components/products/TrendingProductsScrollView';
import CustomText from '../components/common/CustomText';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../configs/colors';
import {useCustomNavigation} from '../hooks/useCustomNavigation';

const Home: React.FC = () => {
  useBackPressExit();

  const navigation = useCustomNavigation();
  const navigateToCategories = () => {
    navigation.navigate('Categories');
  };
  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBar />
      <ScrollView
        className="bg-neutral-50 rounded-t-3xl"
        showsVerticalScrollIndicator={false}>
        <View className="gap-6 pt-6 mb-4">
          <View className="gap-2.5">
            <TitleText text="Izdvajamo ponudu" className="px-4" />
            <SponsoredOffersCarousel />
          </View>
          <View className="gap-6 px-4">
            <TitleText text="Mesečna ušteda" />
            <UserSavingsCounter />
          </View>
          <View className="gap-6">
            <View className="px-4 flex-row items-center justify-between">
              <TitleText text="Trenutno najtraženije" />
              <Pressable
                className="flex-row items-center gap-2"
                onPress={navigateToCategories}>
                <CustomText className="leading-tight font-medium text-suplementary-500">
                  Pogledaj sve
                </CustomText>
                <Ionicons
                  name="arrow-forward-outline"
                  color={colors.suplementary_500}
                />
              </Pressable>
            </View>
            <TrendingProductsScrollView />
          </View>
        </View>
      </ScrollView>
      <BottomNavigationBar activeTab="Home" />
    </SafeAreaView>
  );
};

export default Home;
