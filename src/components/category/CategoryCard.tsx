import {Image, Pressable, StyleSheet} from 'react-native';
import {Category} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import React from 'react';
import CustomText from '../common/CustomText';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({category}) => {
  const navigation = useCustomNavigation();

  const handleCategoryPressed = () => {
    navigation.navigate('ProductsSearch', {category});
  };

  return (
    <Pressable
      onPress={handleCategoryPressed}
      className="bg-primary-800 py-10 rounded-2xl items-center justify-center gap-[10px] border border-secondary-500 min-w-[40%] grow">
      <Image source={{uri: category.picture}} style={style.cardImage} />
      <CustomText className="text-secondary-500 font-semibold text-xl">
        {category.name}
      </CustomText>
    </Pressable>
  );
};

const style = StyleSheet.create({
  cardImage: {
    height: 64,
    width: 64,
  },
});

export default CategoryCard;
