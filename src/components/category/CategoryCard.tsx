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
      className="bg-neutral-100 py-10 rounded-3xl items-center justify-center gap-[10px] border border-suplementary-500 min-w-[40%] grow">
      <Image
        source={
          category.id !== 0
            ? {uri: category.picture}
            : require('../../assets/img/allProductsImage.png')
        }
        style={style.cardImage}
      />
      <CustomText className="text-suplementary-500 font-semibold text-xl">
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
