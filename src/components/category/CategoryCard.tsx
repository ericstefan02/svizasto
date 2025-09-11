import {Image, Pressable, StyleSheet, View} from 'react-native';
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
      className="bg-neutral-100 py-6 rounded-3xl items-center justify-center gap-2 border border-suplementary-500">
      <Image
        source={
          category.id !== 0
            ? {uri: category.picture}
            : require('../../assets/img/allProductsImage.png')
        }
        style={style.cardImage}
      />
      <View className="h-[50px] items-center justify-center">
        <CustomText className="text-suplementary-500 font-semibold text-lg text-center px-4">
          {category.name}
        </CustomText>
      </View>
    </Pressable>
  );
};

const style = StyleSheet.create({
  cardImage: {
    height: 72,
    resizeMode: 'contain',
    width: 72,
  },
});

export default CategoryCard;
