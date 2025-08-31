import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomRoute} from '../hooks/useCustomRoute';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {ActivityIndicator, Pressable, ScrollView, View} from 'react-native';
import {formatDateEUtime, formatUserAddress} from '../utils';
import {useState} from 'react';
import {colors} from '../configs/colors';
import productServices from '../services/productServices';
import useCartStore from '../stores/useCartStore';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import OrderItem from '../components/orders/OrderItem';
import CustomText from '../components/common/CustomText';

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
    DELIVERED: 'bag-check-outline',
    CANCELED: 'trash-outline',
  };

  const textByStatus = {
    PENDING: 'Nije dostavljeno',
    DELIVERED: 'Dostavljeno',
    CANCELED: 'Otkazano',
  };

  const dateByStatus = {
    PENDING: null,
    DELIVERED: order.deliveredDate,
    CANCELED: order.canceledDate,
  };

  const textByPaymentStatus = {
    PAID: 'Plaćeno',
    UNPAID: 'Nije plaćeno',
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
      <HeaderBasicBar
        screenName={`Porudžbina - ${formatDateEUtime(order.created_at)}`}
      />
      <ScrollView className="px-4">
        <View className="gap-6">
          <CustomText className="text-neutral-50 text-xl font-bold">
            {formatDateEUtime(order.created_at)}
          </CustomText>
          <View className="gap-4">
            <CustomText className="text-neutral-50 text-lg font-bold leading-tight">
              Adresa
            </CustomText>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name="location-outline"
                color={colors.neutral_50}
                size={20}
              />
              <CustomText className="text-neutral-50 leading-tight">
                {formatUserAddress(order.address)}
              </CustomText>
            </View>
          </View>
          <View className="gap-4">
            <CustomText className="text-neutral-50 text-lg font-bold leading-tight">
              Status
            </CustomText>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name={iconByStatus[order.status]}
                color={colors.neutral_50}
                size={20}
              />
              <CustomText className="text-neutral-50 leading-tight">
                {textByStatus[order.status]}
              </CustomText>
              <CustomText className="text-neutral-50 leading-tight">
                {' '}
                {formatDateEUtime(dateByStatus[order.status])}
              </CustomText>
            </View>
          </View>
          <View className="gap-4">
            <CustomText className="text-neutral-50 text-lg font-bold leading-tight">
              Iznos
            </CustomText>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name="wallet-outline"
                size={20}
                color={colors.neutral_50}
              />
              <CustomText className="text-neutral-50 leading-tight">
                {' '}
                {Number(order.totalPrice).toFixed(2)} RSD
              </CustomText>
            </View>
          </View>
          <Pressable
            onPress={refetchOrderItems}
            className="items-center justify-center rounded-lg bg-secondary-500 py-3">
            {loading ? (
              <ActivityIndicator size={24} color={colors.neutral_950} />
            ) : (
              <CustomText className="font-bold text-lg">
                Poruči ponovo
              </CustomText>
            )}
          </Pressable>
          <CustomText className="text-neutral-50 text-xl font-bold">
            Rezime porudžbine
          </CustomText>
          <View className="flex-row items-center justify-between">
            <CustomText className="text-neutral-50 text-lg font-bold">
              Naručeni proizvodi
            </CustomText>
            <CustomText className="text-neutral-50 text-lg font-bold">
              {order.itemsTotalPrice} RSD
            </CustomText>
          </View>
          <View className="gap-4">
            {order.items.map(i => (
              <OrderItem key={i.id} item={i} />
            ))}
          </View>
          <View className="flex-row items-center justify-between">
            <CustomText className="text-neutral-50 text-lg font-bold">
              Cena dostave
            </CustomText>
            <CustomText className="text-neutral-50 text-lg font-bold">
              {order.deliveryTotalPrice} RSD
            </CustomText>
          </View>
          <View className="h-px w-full bg-neutral-50/30" />
          <View className="flex-row items-center justify-between">
            <CustomText className="text-neutral-50 text-lg font-bold">
              Ukupno u RSD ( sa PDV-om)
            </CustomText>
            <CustomText className="text-neutral-50 text-lg font-bold">
              {order.totalPrice} RSD
            </CustomText>
          </View>
          <View className="h-px w-full bg-neutral-50/30" />
          <CustomText className="text-neutral-50 text-xl font-bold">
            Informacije o porudžbini
          </CustomText>
          <View className="gap-2 mb-4">
            <CustomText className="text-neutral-50">
              Broj porudžbine: {order.orderNumber}
            </CustomText>
            <CustomText className="text-neutral-50">
              Vreme porudžbine: {formatDateEUtime(order.created_at)}
            </CustomText>
            <CustomText className="text-neutral-50">
              Način plaćanja: {textByPaymentType[order.paymentType]}
            </CustomText>
            <CustomText className="text-neutral-50">
              Status plaćanja: {textByPaymentStatus[order.paymentStatus]}
            </CustomText>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SingleUserOrder;
