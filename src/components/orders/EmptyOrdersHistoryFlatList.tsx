import {Text, View} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {colors} from '../../configs/colors';
import Button from '../common/Button';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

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
        color={colors.secondary_500}
        size={116}
      />
      <Text className="text-neutral-50 text-center font-semibold text-3xl">
        Još uvek niste izvršili nijednu kupovinu
      </Text>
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
