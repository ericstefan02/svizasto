import {View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import Button from '../common/Button';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import CustomText from '../common/CustomText';

interface EmptyOrdersHistoryFlatListProps {
  loading: boolean;
}

const EmptyOrdersHistoryFlatList: React.FC<EmptyOrdersHistoryFlatListProps> = ({
  loading,
}) => {
  const navigation = useCustomNavigation();

  if (loading) {
    return null;
  }

  return (
    <View className="flex-col gap-4 items-center justify-center">
      <Ionicons
        name="bag-handle-outline"
        color={colors.suplementary_500}
        size={116}
      />
      <CustomText className="text-suplementary-700 text-center font-semibold text-3xl">
        Još uvek niste izvršili nijednu kupovinu
      </CustomText>
      <Button
        text="Pregledaj proizvode"
        type="outlined"
        onPress={() => {
          navigation.navigate('Categories');
        }}
      />
    </View>
  );
};

export default EmptyOrdersHistoryFlatList;
