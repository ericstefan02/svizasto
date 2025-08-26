import {Image, Pressable} from 'react-native';
import {Category} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import CustomText from '../common/CustomText';

interface CategoryRowProps {
  category: Category;
  onPress: () => void;
}

const CategoryRow: React.FC<CategoryRowProps> = ({category, onPress}) => {
  const navigation = useCustomNavigation();

  return (
    <Pressable
      className="flex flex-row items-center justify-between"
      onPress={() => {
        navigation.navigate('ProductsSearch', {category});
        onPress();
      }}>
      <CustomText className="text-lg text-neutral-50 font-bold">
        {category.name}
      </CustomText>
      <Image source={{uri: category.picture}} />
    </Pressable>
  );
};

export default CategoryRow;
