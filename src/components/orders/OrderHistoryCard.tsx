import {Image, Pressable, StyleSheet, View} from 'react-native';
import {Order} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import {formatDateEUtime, formatPriceRSD} from '../../utils';
import CustomText from '../common/CustomText';
import {GlobalStyles} from '../../assets/style/GlobalStyles';

interface OrderHistoryCardProps {
  order: Order;
  holderClassName?: string;
}

const OrderHistoryCard: React.FC<OrderHistoryCardProps> = ({
  order,
  holderClassName = '',
}) => {
  const navigation = useCustomNavigation();
  const navigateToSingleOrderScreen = () => {
    navigation.navigate('SingleUserOrder', {order});
  };

  const formatProductNames = () => {
    const names = order.items.map(o => o.name);
    return names.join(', ');
  };

  const textByStatus = {
    PENDING: 'Nije dostavljeno',
    PACKED: 'Spakovano',
    DELIVERED: 'Dostavljeno',
    CANCELED: 'Otkazano',
  };

  const dateByStatus = {
    PENDING: null,
    PACKED: null,
    DELIVERED: order.deliveredDate,
    CANCELED: order.canceledDate,
  };

  return (
    <Pressable
      className={`${holderClassName} px-4 py-3 bg-neutral-50 rounded-md flex-row items-center gap-4`}
      style={GlobalStyles.productCardHolder}
      onPress={navigateToSingleOrderScreen}>
      <Image
        source={{uri: order.items[0].picture}}
        style={styles.imageSize}
        className="rounded-md"
      />
      <View className="gap-2 flex-1">
        <View className="flex-row justify-between flex-wrap gap-3 items-center">
          <CustomText className="text-suplementary-700 font-medium">
            {formatDateEUtime(order.created_at)}
          </CustomText>
          <CustomText className="text-lg font-bold text-suplementary-500">
            {formatPriceRSD(order.totalPrice)}
          </CustomText>
        </View>
        <CustomText
          className="text-suplementary-700"
          numberOfLines={1}
          ellipsizeMode="tail">
          {formatProductNames()}
        </CustomText>
        <View className="flex-row gap-4 items-center">
          <CustomText className="text-suplementary-500 font-bold">
            {textByStatus[order.status]}
          </CustomText>
          <CustomText className="text-suplementary-500 font-medium">
            {formatDateEUtime(dateByStatus[order.status], false)}
          </CustomText>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  imageSize: {
    height: 70,
    width: 70,
    resizeMode: 'contain',
  },
});

export default OrderHistoryCard;
