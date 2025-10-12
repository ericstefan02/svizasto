import {View} from 'react-native';
import {nutriScoreType, Product} from '../../interfaces';
import CustomText from '../common/CustomText';
import {AnimatedCircularProgress} from 'react-native-circular-progress';

interface ProductNutriScoreProps {
  product: Product;
  isVisible?: boolean;
}

const percentageByScore: Record<nutriScoreType, number> = {
  A: 100,
  B: 80,
  C: 60,
  D: 40,
  E: 20,
};

const colorByScore: Record<nutriScoreType, string> = {
  A: 'text-suplementary-500',
  B: 'text-suplementary-400',
  C: 'text-yellow-500',
  D: 'text-orange-600',
  E: 'text-red-700',
};

const ProductNutriScore: React.FC<ProductNutriScoreProps> = ({
  product,
  isVisible = true,
}) => {
  if (!product.nutriScore) {
    return null;
  }

  const fillValue = !isVisible ? 0 : percentageByScore[product.nutriScore!];

  return (
    <View className="bg-suplementary-100 items-center rounded-3xl gap-4 py-6">
      <CustomText className="leading-tight text-lg text-suplementary-700 font-medium">
        Nutri-Score
      </CustomText>
      <AnimatedCircularProgress
        size={120}
        width={15}
        fill={fillValue}
        tintColor="#5A8D3F"
        rotation={0}
        backgroundColor="#C7E2BF">
        {() => (
          <CustomText
            className={`text-7xl font-bold ${
              colorByScore[product.nutriScore!]
            }`}>
            {product.nutriScore}
          </CustomText>
        )}
      </AnimatedCircularProgress>
    </View>
  );
};

export default ProductNutriScore;
