import {Image, StyleSheet, View} from 'react-native';
import {OrderProduct} from '../../interfaces';
import CustomText from '../common/CustomText';

interface OrderItemProps {
  item: OrderProduct;
}

const OrderItem: React.FC<OrderItemProps> = ({item}) => {
  return (
    <View className="px-4 py-3 rounded-md bg-neutral-100 flex-row gap-6 items-center">
      <Image source={{uri: item.picture}} style={style.imageSize} />
      <View className="gap-2">
        <CustomText className="text-suplementary-700 font-medium">
          {item.name}
        </CustomText>
        <CustomText className="text-suplementary-700">
          {item.price}/{item.unit}
        </CustomText>
        <CustomText className="text-suplementary-500">
          Ukupno: {item.price} x{item.quantity} ={' '}
          <CustomText className="font-bold">
            {item.price * item.quantity} RSD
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
