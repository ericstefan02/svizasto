import {ScrollView, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../components/layout/HeaderBar';
import BottomNavigationBar from '../components/layout/BottomNavigationBar';
import TitleText from '../components/common/TitleText';
import {Category} from '../interfaces';
import CategoryCard from '../components/products/CategoryCard';

const Categories: React.FC = () => {
  const categories: Category[] = [
    {
      name: 'Mesara',
      icon: 'drumstick-bite',
    },
    {
      name: 'Mlekara',
      icon: 'cheese',
    },
    {
      name: 'Pekara',
      icon: 'bread-slice',
    },
    {
      name: 'Slatkiši',
      icon: 'candy-cane',
    },
    {
      name: 'Obroci',
      icon: 'utensils',
    },
    {
      name: 'Prirodna pića',
      icon: 'glass-water',
    },
    {
      name: 'Zimnica',
      icon: 'pepper-hot',
    },
    {
      name: 'Konzervisano',
      icon: 'jar',
    },
    {
      name: 'Žitarice',
      icon: 'wheat-awn',
    },
    {
      name: 'Namirnice',
      icon: 'basket-shopping',
    },
    {
      name: 'Svi proizvodi',
      icon: 'list',
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBar />
      <ScrollView className="px-4 gap-4">
        <TitleText text="Kategorije" />
        <View className="my-4 gap-4 flex-row flex-1 basis-2 flex-wrap">
          {categories.map(c => (
            <CategoryCard category={c} key={c.name} />
          ))}
        </View>
      </ScrollView>
      <BottomNavigationBar activeTab="Categories" />
    </SafeAreaView>
  );
};

export default Categories;
