import {View} from 'react-native';
import type {supplierLevel} from '../../interfaces';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors.js';
import CustomText from '../common/CustomText';

interface ProductLabelProps {
  label: supplierLevel;
  fullBorder?: boolean;
  iconLabel?: boolean;
}

const ProductLabel: React.FC<ProductLabelProps> = ({
  label,
  fullBorder = false,
  iconLabel = false,
}) => {
  const labelText = () => {
    const textByType = {
      PLATINUM: 'Platinasti',
      GOLD: 'Zlatni',
      SILVER: 'Srebrni',
      BRONZE: 'Bronzani',
    };

    return textByType[label];
  };

  const chipClassName = () => {
    const classByType = {
      PLATINUM: 'bg-platinum',
      GOLD: 'bg-secondary-500',
      SILVER: 'bg-neutral-500',
      BRONZE: 'bg-secondary-700',
    };

    return classByType[label];
  };

  return (
    <View
      className={`${iconLabel ? 'py-1.5 px-2.5' : 'px-4 py-2'} ${
        fullBorder ? 'border' : ''
      }  border-neutral-50/90  rounded-tl-md rounded-br-md ${chipClassName()}`}>
      {iconLabel ? (
        <Ionicons name="star-outline" size={12} color={colors.neutral_50} />
      ) : (
        <CustomText className="text-neutral-50 font-bold uppercase text-sm">
          {labelText()}
        </CustomText>
      )}
    </View>
  );
};

export default ProductLabel;
