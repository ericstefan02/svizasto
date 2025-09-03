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
    picture: 'bla',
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
        <View className="my-4 gap-4 flex-row flex-1 basis-2 flex-wrap">
          {allParentCategories.map(c => (
            <CategoryCard category={c} key={c.id.toString()} />
          ))}
        </View>
      </ScrollView>
      <BottomNavigationBar activeTab="Categories" />
    </SafeAreaView>
  );
};

export default Categories;
