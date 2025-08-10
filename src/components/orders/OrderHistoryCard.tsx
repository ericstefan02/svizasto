import {Pressable, Text} from 'react-native';
import {Order} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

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

  return (
    <Pressable
      className={`${holderClassName}`}
      onPress={navigateToSingleOrderScreen}>
      <Text>{order.id}</Text>
    </Pressable>
  );
};

export default OrderHistoryCard;
