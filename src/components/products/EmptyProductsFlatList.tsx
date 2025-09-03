import {View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import CustomText from '../common/CustomText';

interface EmptyProductsFlatListProps {
  loading: boolean;
}

const EmptyProductsFlatList: React.FC<EmptyProductsFlatListProps> = ({
  loading,
}) => {
  if (loading) {
    return null;
  }

  return (
    <View className="flex-col gap-4 items-center justify-center">
      <Ionicons
        name="alert-circle-outline"
        color={colors.suplementary_500}
        size={116}
      />
      <CustomText className="text-suplementary-700 text-center font-semibold text-3xl">
        Žao nam je, ovakvi proizvodi ne postoje
      </CustomText>
    </View>
  );
};

export default EmptyProductsFlatList;
