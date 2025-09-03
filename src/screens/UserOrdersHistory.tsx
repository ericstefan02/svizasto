import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {useCallback, useEffect, useState} from 'react';
import {Order} from '../interfaces';
import orderServices from '../services/orderServices';
import useUserStore from '../stores/useUserStore';
import usePagination from '../hooks/usePagination';
import {ActivityIndicator, FlatList, ListRenderItem, View} from 'react-native';
import {colors} from '../configs/colors';
import EmptyOrdersHistoryFlatList from '../components/orders/EmptyOrdersHistoryFlatList';
import OrderHistoryCard from '../components/orders/OrderHistoryCard';

const LIMIT = 10;

const UserOrdersHistory: React.FC = () => {
  const user = useUserStore(state => state.user);

  const {page, loading, setLoading, setTotal, increasePageIfPossible} =
    usePagination({limit: LIMIT});

  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.id) {
        return;
      }
      try {
        setLoading(true);
        const response = await orderServices.getOrdersWithPagination(
          page,
          LIMIT,
          user?.id,
        );
        setOrders(prevOrders => [...prevOrders, ...response.orders]);
        setTotal(response.total);
      } catch (err) {
        console.log('Error while fetching user orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [page, user?.id, setLoading, setTotal]);

  const renderItem: ListRenderItem<Order> = useCallback(({item, index}) => {
    return (
      <OrderHistoryCard holderClassName={index ? 'mt-4' : ''} order={item} />
    );
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar screenName="Istorija porudžbina" />
      <View className="flex-1 bg-neutral-50 rounded-t-3xl">
        <FlatList
          className="px-4 my-4"
          data={orders}
          renderItem={renderItem}
          keyExtractor={order => order.id.toString()}
          onEndReached={increasePageIfPossible}
          showsVerticalScrollIndicator={false}
          contentContainerClassName={orders.length ? '' : 'my-auto'}
          ListEmptyComponent={<EmptyOrdersHistoryFlatList loading={loading} />}
          ListFooterComponent={
            <>
              {loading && (
                <ActivityIndicator
                  className="my-4"
                  size="large"
                  color={colors.suplementary_500}
                />
              )}
            </>
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default UserOrdersHistory;
