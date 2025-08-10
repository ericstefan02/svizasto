import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomRoute} from '../hooks/useCustomRoute';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';

const SingleUserOrder: React.FC = () => {
  const route = useCustomRoute<'SingleUserOrder'>();
  const order = route.params.order;

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName={`Porudžbina - ${order.id}`} />
    </SafeAreaView>
  );
};

export default SingleUserOrder;
