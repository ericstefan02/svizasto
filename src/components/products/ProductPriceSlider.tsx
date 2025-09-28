import {useCallback} from 'react';
import {View} from 'react-native';
import RangeSlider from '@svi-za-sto/rn-range-slider';
import CustomText from '../common/CustomText';
import TitleText from '../common/TitleText';

interface ProductPriceSliderProps {
  min: number;
  max: number;
  low: number;
  high: number;
  onRangeChanged: (min: number, max: number) => void;
}

const ProductPriceSlider: React.FC<ProductPriceSliderProps> = ({
  min,
  max,
  low,
  high,
  onRangeChanged,
}) => {
  const handleValueChanged = useCallback(
    (lowVal: number, highVal: number) => {
      onRangeChanged(lowVal, highVal);
    },
    [onRangeChanged],
  );

  const renderThumb = () => {
    return <View className="h-6 w-6 rounded-full bg-suplementary-500" />;
  };

  const renderRail = () => {
    return (
      <View className="bg-suplementary-200 flex-1 h-3 rounded-full items-center" />
    );
  };

  const renderRailSelected = () => {
    return <View className="bg-suplementary-400 h-3 rounded-full" />;
  };

  const renderLabel = (value: number) => {
    return (
      <View className="bg-suplementary-500 rounded-lg px-3 py-2 mb-1">
        <CustomText className="text-neutral-50 font-medium text-lg">
          {value}
        </CustomText>
      </View>
    );
  };
  return (
    <View className="gap-4">
      <TitleText text="Opseg cene" />
      <RangeSlider
        min={min}
        max={max}
        low={low}
        high={high}
        step={20}
        onValueChanged={handleValueChanged}
        renderThumb={renderThumb}
        renderRail={renderRail}
        floatingLabel={true}
        renderLabel={renderLabel}
        renderRailSelected={renderRailSelected}
      />
      <View className="flex-row items-center justify-between px-1">
        <CustomText className="text-suplementary-700 font-medium text-lg">
          {low}
        </CustomText>
        <CustomText className="text-suplementary-700 font-medium text-lg">
          {high}
        </CustomText>
      </View>
    </View>
  );
};

export default ProductPriceSlider;
