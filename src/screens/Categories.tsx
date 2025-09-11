import {ScrollView, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../components/layout/HeaderBar';
import BottomNavigationBar from '../components/layout/BottomNavigationBar';
import TitleText from '../components/common/TitleText';
import CategoryCard from '../components/category/CategoryCard';
import useCategoriesStore from '../stores/useCategoriesStore';
import {Category} from '../interfaces';

const Categories: React.FC = () => {
  const categories = useCategoriesStore(state => state.parentCategories);

  const allProductsCategory: Category = {
    id: 0,
    name: 'Svi proizvodi',
    picture: '',
    parentCategory: null,
    childCategories: [],
  };

  const allParentCategories = [...categories, allProductsCategory];

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBar />
      <ScrollView
        className="px-4 gap-4 bg-neutral-50 pt-6 rounded-t-3xl"
        showsVerticalScrollIndicator={false}>
        <TitleText text="Kategorije" />
        {/* Ovaj trik sa px i mx obavezno zapamtiti */}
        <View className="mb-4 mt-2 pb-4 -mx-2 flex-row flex-1 flex-wrap">
          {allParentCategories.map(c => (
            <View className="basis-1/2 grow px-2 py-2" key={c.id.toString()}>
              <CategoryCard category={c} />
            </View>
          ))}
        </View>
      </ScrollView>
      <BottomNavigationBar activeTab="Categories" />
    </SafeAreaView>
  );
};

export default Categories;
