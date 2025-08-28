/* eslint-disable react-native/no-inline-styles */
import {Image, View} from 'react-native';
import {Product} from '../../interfaces';
import ProductLabel from './ProductLabel';
import {Pressable} from 'react-native';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import ProductCartControl from './ProductCartControl';
import CustomText from '../common/CustomText';

interface SearchProductCardProps {
  product: Product;
  holderClassName?: string;
}

const SearchProductCard: React.FC<SearchProductCardProps> = ({
  product,
  holderClassName = '',
}) => {
  const navigation = useCustomNavigation();

  return (
    <Pressable
      onPress={() => {
        navigation.navigate('SingleProduct', {product});
      }}
      className={`${holderClassName} flex-row rounded-md border border-primary-600/80 relative`}>
      <Image
        source={{uri: product.picture}}
        style={{width: 110, height: '100%', minHeight: 100}}
        className="rounded-l-md"
      />
      <View className="bg-primary-800 flex-1 rounded-r-md p-4">
        <CustomText className="text-neutral-50 text-lg font-bold ">
          {product.name}
        </CustomText>
        <CustomText className="text-neutral-50 text-sm font-medium my-1">
          {product.supplier.name}
        </CustomText>
        <View>
          <CustomText className="text-neutral-50 text-sm">
            {product.weight} {product.unit}
          </CustomText>
        </View>
        <View className="mt-auto flex-row items-center gap-1">
          <CustomText className="text-2xl text-secondary-500 font-semibold">
            {product.price}
          </CustomText>
          <CustomText className="text-neutral-50 font-medium text-sm mt-1.5">
            RSD
          </CustomText>
        </View>
      </View>
      <View className="absolute left-0 top-0">
        {product.supplier.level && (
          <ProductLabel
            label={product.supplier.level}
            iconLabel={true}
            fullBorder={true}
          />
        )}
      </View>
      <View className="absolute right-4 bottom-4">
        <ProductCartControl product={product} size="sm" />
      </View>
    </Pressable>
  );
};

export default SearchProductCard;
