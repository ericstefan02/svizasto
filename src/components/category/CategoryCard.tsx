import {Image, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {Category} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import React, {useState} from 'react';
import CustomModal from '../common/CustomModal';
import CategoryRow from './CategoryRow';
import CustomText from '../common/CustomText';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({category}) => {
  const navigation = useCustomNavigation();

  const [
    isChildrenCategoriesModalVisible,
    setIsChildrenCategoriesModalVisible,
  ] = useState(false);

  const handleCategoryPressed = () => {
    if (category.childCategories.length) {
      setIsChildrenCategoriesModalVisible(true);
    } else {
      navigation.navigate('ProductsSearch', {category});
    }
  };

  const allSubCategories = [
    ...category.childCategories,
    {...category, name: `Svi proizvodi - ${category.name}`},
  ];

  return (
    <Pressable
      onPress={handleCategoryPressed}
      className="bg-primary-800 py-10 rounded-2xl items-center justify-center gap-[10px] border border-secondary-500 min-w-[40%] grow">
      <Image source={{uri: category.picture}} style={style.cardImage} />
      <CustomText className="text-secondary-500 font-semibold text-xl">
        {category.name}
      </CustomText>
      <CustomModal
        title={category.name}
        isVisible={isChildrenCategoriesModalVisible}
        onClose={() => {
          setIsChildrenCategoriesModalVisible(false);
        }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View className="flex flex-col gap-4">
            {allSubCategories.map((c, index) => (
              <React.Fragment key={c.id}>
                <CategoryRow
                  category={c}
                  onPress={() => {
                    setIsChildrenCategoriesModalVisible(false);
                  }}
                />
                {index !== allSubCategories.length - 1 && (
                  <View className="bg-neutral-50/20 w-full h-px" />
                )}
              </React.Fragment>
            ))}
          </View>
        </ScrollView>
      </CustomModal>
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
