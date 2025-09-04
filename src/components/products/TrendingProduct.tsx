import {View} from 'react-native';
import {Product} from '../../interfaces';

interface TrendingProductProps {
  product: Product;
}

const TrendingProduct: React.FC<TrendingProductProps> = ({product}) => {
  return (
    <View className="border border-suplementary-500 rounded-lg h-full "></View>
  );
};

export default TrendingProduct;
