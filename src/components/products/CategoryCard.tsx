import {Pressable, Text} from 'react-native';
import {Category} from '../../interfaces';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {colors} from '../../configs/colors';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({category}) => {
  const navigation = useCustomNavigation();

  const navigateToProducts = () => {
    navigation.navigate('ProductsSearch', {category});
  };

  return (
    <Pressable
      onPress={navigateToProducts}
      className="bg-primary-800 py-10 rounded-2xl items-center justify-center gap-[10px] border border-secondary-500 min-w-[40%] grow">
      <FontAwesome6
        name={category.icon}
        size={42}
        color={colors.secondary_500}
      />
      <Text className="text-secondary-500 font-semibold text-xl">
        {category.name}
      </Text>
    </Pressable>
  );
};

export default CategoryCard;
