import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomRoute} from '../hooks/useCustomRoute';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {formatDateEUtime, formatUserAddress} from '../utils';
import {useState} from 'react';
import {colors} from '../configs/colors';
import productServices from '../services/productServices';
import useCartStore from '../stores/useCartStore';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import OrderItem from '../components/orders/OrderItem';

const SingleUserOrder: React.FC = () => {
  const route = useCustomRoute<'SingleUserOrder'>();
  const order = route.params.order;

  const addProductsWithQuantity = useCartStore(
    state => state.addProductsWithQuantity,
  );
  const navigation = useCustomNavigation();

  const [loading, setLoading] = useState(false);

  const iconByStatus = {
    PENDING: 'bag-handle-outline',
    PAID: 'bag-check-outline',
    CANCELED: 'trash-outline',
  };

  const textByStatus = {
    PENDING: 'Nije dostavljeno',
    PAID: 'Dostavljeno',
    CANCELED: 'Otkazano',
  };

  const textByPaymentType = {
    CASH: 'Gotovinom',
    CARD: 'Karticom',
  };

  const refetchOrderItems = async () => {
    try {
      setLoading(true);

      const itemIds = order.items.map(i => i.id);
      const liveItems = await productServices.getLiveProductsByIds(itemIds);

      const orderQuantityMap = new Map();
      order.items.forEach(item => {
        orderQuantityMap.set(item.id, item.quantity);
      });

      const liveItemsWithQuantity = liveItems.map(liveItem => {
        return {
          ...liveItem,
          quantity: orderQuantityMap.get(liveItem.id) || 0,
        };
      });

      addProductsWithQuantity(liveItemsWithQuantity);
      navigation.navigate('Cart');
    } catch (err) {
      console.log('Error while refetching order items', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName={`Porudžbina - ${order.orderNumber}`} />
      <ScrollView className="px-4">
        <View className="gap-6">
          <Text className="text-neutral-50 text-xl font-bold">
            {formatDateEUtime(order.createdAt)}
          </Text>
          <View className="gap-4">
            <Text className="text-neutral-50 text-lg font-bold">Adresa</Text>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name="location-outline"
                color={colors.neutral_50}
                size={20}
              />
              <Text className="text-neutral-50">
                {formatUserAddress(order.userAddress)}
              </Text>
            </View>
          </View>
          <View className="gap-4">
            <Text className="text-neutral-50 text-lg font-bold">Status</Text>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name={iconByStatus[order.status]}
                color={colors.neutral_50}
                size={20}
              />
              <Text className="text-neutral-50">
                {textByStatus[order.status]}
              </Text>
              {order.status === 'PAID' && (
                <Text className="text-neutral-50">
                  {' '}
                  {formatDateEUtime(order.deliveredDate)}
                </Text>
              )}
            </View>
          </View>
          <View className="gap-4">
            <Text className="text-neutral-50 text-lg font-bold">Iznos</Text>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name="wallet-outline"
                size={20}
                color={colors.neutral_50}
              />
              <Text className="text-neutral-50"> {order.totalPrice} din</Text>
            </View>
          </View>
          <Pressable
            onPress={refetchOrderItems}
            className="items-center justify-center rounded-lg bg-secondary-500 py-3">
            {loading ? (
              <ActivityIndicator size={24} color={colors.neutral_950} />
            ) : (
              <Text className="font-bold text-lg">Poruči ponovo</Text>
            )}
          </Pressable>
          <Text className="text-neutral-50 text-xl font-bold">
            Rezime porudžbine
          </Text>
          <View className="flex-row items-center justify-between">
            <Text className="text-neutral-50 text-lg font-bold">
              Naručeni proizvodi
            </Text>
            <Text className="text-neutral-50 text-lg font-bold">
              {order.itemsTotalPrice} din
            </Text>
          </View>
          <View className="gap-4">
            {order.items.map(i => (
              <OrderItem key={i.id} item={i} />
            ))}
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-neutral-50 text-lg font-bold">
              Cena dostave
            </Text>
            <Text className="text-neutral-50 text-lg font-bold">
              {order.deliveryTotalPrice} din
            </Text>
          </View>
          <View className="h-px w-full bg-neutral-50/30" />
          <View className="flex-row items-center justify-between">
            <Text className="text-neutral-50 text-lg font-bold">
              Ukupno u RSD ( sa PDV-om)
            </Text>
            <Text className="text-neutral-50 text-lg font-bold">
              {order.totalPrice} din
            </Text>
          </View>
          <View className="h-px w-full bg-neutral-50/30" />
          <Text className="text-neutral-50 text-xl font-bold">
            Informacije o porudžbini
          </Text>
          <View className="gap-2 mb-4">
            <Text className="text-neutral-50">
              Broj porudžbine: {order.orderNumber}
            </Text>
            <Text className="text-neutral-50">
              Vreme porudžbine: {formatDateEUtime(order.createdAt)}
            </Text>
            <Text className="text-neutral-50">
              Način plaćanja: {textByPaymentType[order.paymentType]}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SingleUserOrder;
