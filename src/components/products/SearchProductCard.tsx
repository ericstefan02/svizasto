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
      className={`${holderClassName} flex-row rounded-md relative`}>
      <Image
        source={{uri: product.picture}}
        style={{width: 110, height: '100%', minHeight: 100}}
        className="rounded-l-md"
      />
      <View className="bg-neutral-100 flex-1 rounded-r-md p-4 gap-1.5">
        <CustomText className="text-suplementary-700 leading-tight text-lg font-bold ">
          {product.name}
        </CustomText>
        <CustomText className="text-suplementary-700 text-sm font-medium leading-tight">
          {product.supplier.name}
        </CustomText>
        <View>
          <CustomText className="text-suplementary-700 text-sm leading-tight">
            {product.weight} {product.unit}
          </CustomText>
        </View>
        <View className="mt-auto flex-row items-end gap-1">
          <CustomText className="text-2xl text-suplementary-500 font-semibold leading-none">
            {product.price}
          </CustomText>
          <CustomText className="text-suplementary-500 font-medium text-sm leading-tight">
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
      <View className="absolute right-0 bottom-0">
        <ProductCartControl product={product} size="sm" theme="light" />
      </View>
    </Pressable>
  );
};

export default SearchProductCard;
