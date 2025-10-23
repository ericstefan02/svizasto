import {View} from 'react-native';
import {colors} from '../../configs/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomText from '../common/CustomText';
import Button from '../common/Button';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

interface EmptyOffersFlatListProps {
  loading: boolean;
}

const EmptyOffersFlatList: React.FC<EmptyOffersFlatListProps> = ({loading}) => {
  const navigation = useCustomNavigation();
  if (loading) {
    return null;
  }

  return (
    <View className="flex-col gap-4 items-center justify-center">
      <Ionicons
        name="pricetag-outline"
        color={colors.suplementary_500}
        size={116}
      />
      <CustomText className="text-suplementary-700 text-center font-semibold text-3xl">
        Trenutno nema dostupnih ponuda
      </CustomText>
      <Button
        text="Pregledaj ostale proizvode"
        type="outlined"
        onPress={() => {
          navigation.navigate('Categories');
        }}
      />
    </View>
  );
};

export default EmptyOffersFlatList;
