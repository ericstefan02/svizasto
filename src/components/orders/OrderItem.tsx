import {Image, StyleSheet, Text, View} from 'react-native';
import {OrderProduct} from '../../interfaces';

interface OrderItemProps {
  item: OrderProduct;
}

const OrderItem: React.FC<OrderItemProps> = ({item}) => {
  return (
    <View className="px-4 py-3 rounded-md bg-primary-800 flex-row gap-6 items-center">
      <Image source={{uri: item.picture}} style={style.imageSize} />
      <View className="gap-2">
        <Text className="text-neutral-50 font-medium">{item.name}</Text>
        <Text className="text-neutral-50">
          {item.price}/{item.unit}
        </Text>
        <Text className="text-neutral-50">
          Ukupno: {item.price} x{item.quantity} ={' '}
          <Text className="font-bold">{item.price * item.quantity} din</Text>
        </Text>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  imageSize: {
    height: 60,
    width: 60,
  },
});

export default OrderItem;
