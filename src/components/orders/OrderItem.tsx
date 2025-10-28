import {Image, StyleSheet, View} from 'react-native';
import {OrderProduct} from '../../interfaces';
import CustomText from '../common/CustomText';
import {GlobalStyles} from '../../assets/style/GlobalStyles';
import {formatPriceRSD, formatUnit} from '../../utils';

interface OrderItemProps {
  item: OrderProduct;
}

const OrderItem: React.FC<OrderItemProps> = ({item}) => {
  return (
    <View
      className="px-4 py-3 rounded-md bg-neutral-50 flex-row gap-6 items-center"
      style={GlobalStyles.productCardHolder}>
      <Image source={{uri: item.picture}} style={style.imageSize} />
      <View className="gap-2 flex-1">
        <CustomText className="text-suplementary-700 font-medium">
          {item.name}
        </CustomText>
        <CustomText className="text-suplementary-700">
          {formatPriceRSD(item.price)}/{formatUnit(item.unit)}
        </CustomText>
        <CustomText className="text-suplementary-500">
          Ukupno: {formatPriceRSD(item.price, false)} x{item.quantity} ={' '}
          <CustomText className="font-bold">
            {formatPriceRSD(item.price * item.quantity)}
          </CustomText>
        </CustomText>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  imageSize: {
    height: 60,
    width: 60,
    resizeMode: 'contain',
  },
});

export default OrderItem;
