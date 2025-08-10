import {Image, Pressable, Text} from 'react-native';
import {Category} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

interface CategoryRowProps {
  category: Category;
}

const CategoryRow: React.FC<CategoryRowProps> = ({category}) => {
  const navigation = useCustomNavigation();

  return (
    <Pressable
      className="flex flex-row items-center justify-between"
      onPress={() => {
        navigation.navigate('ProductsSearch', {category});
      }}>
      <Text className="text-lg text-neutral-50 font-bold">{category.name}</Text>
      <Image source={{uri: category.picture}} />
    </Pressable>
  );
};

export default CategoryRow;
