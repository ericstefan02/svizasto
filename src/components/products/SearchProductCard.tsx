/* eslint-disable react-native/no-inline-styles */
import {Image, View} from 'react-native';
import {Product} from '../../interfaces';
import {Pressable} from 'react-native';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import ProductCartControl from './ProductCartControl';
import CustomText from '../common/CustomText';
import {GlobalStyles} from '../../assets/style/GlobalStyles';
import ProductActionLabel from './ProductActionLabel';
import {formatPriceRSD, formatUnit} from '../../utils';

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
      className={`${holderClassName} flex-row rounded-lg relative bg-neutral-50`}
      style={GlobalStyles.productCardHolder}>
      <ProductActionLabel product={product} />
      <View className="px-1 py-1 h-28 w-28 items-center justify-center my-auto">
        <Image
          source={{uri: product.picture}}
          style={{width: '100%', height: '100%', resizeMode: 'contain'}}
          className="rounded-l-md my-auto"
        />
      </View>
      <View className="flex-1 rounded-r-md p-4 gap-1.5">
        <CustomText className="text-suplementary-700 leading-tight text-lg font-bold">
          {product.name}
        </CustomText>
        <CustomText className="text-suplementary-700 text-sm font-medium leading-tight">
          {product.supplier.name}
        </CustomText>
        <View>
          <CustomText className="text-suplementary-700 text-sm leading-tight">
            {product.weight} {formatUnit(product.unit)}
          </CustomText>
        </View>
        <View className="mt-auto mb-2 gap-0.5">
          <CustomText className="text-2xl text-suplementary-500 font-bold leading-tight">
            {formatPriceRSD(product.actionPrice || product.price, false)}{' '}
            <CustomText className="text-suplementary-500 font-medium text-sm">
              RSD
            </CustomText>
          </CustomText>

          <CustomText className="text-sm text-suplementary-700 leading-tight">
            {formatPriceRSD(product.marketPrice, false)}{' '}
            <CustomText className="text-xs">RSD</CustomText>
          </CustomText>
        </View>
      </View>
      {/* <View className="absolute left-0 top-0">
        {product.supplier.level && (
          <ProductLabel
            label={product.supplier.level}
            iconLabel={true}
            fullBorder={true}
          />
        )}
      </View> */}
      <View className="absolute right-0 bottom-0">
        <ProductCartControl product={product} size="sm" theme="light" />
      </View>
    </Pressable>
  );
};

export default SearchProductCard;
