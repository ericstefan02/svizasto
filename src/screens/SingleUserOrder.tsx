import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomRoute} from '../hooks/useCustomRoute';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {Alert, ScrollView, View} from 'react-native';
import {formatDateEUtime, formatOrderAddress, formatPriceRSD} from '../utils';
import {useState} from 'react';
import {colors} from '../configs/colors';
import productServices from '../services/productServices';
import useCartStore from '../stores/useCartStore';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import OrderItem from '../components/orders/OrderItem';
import CustomText from '../components/common/CustomText';
import Button from '../components/common/Button';
import orderServices from '../services/orderServices';
import Toast from 'react-native-toast-message';
import useOrdersStore from '../stores/useOrdersStore';

const SingleUserOrder: React.FC = () => {
  const route = useCustomRoute<'SingleUserOrder'>();
  const [order, setOrder] = useState(route.params.order);
  const updateOrderInStore = useOrdersStore(state => state.updateOrder);

  const addProductsWithQuantity = useCartStore(
    state => state.addProductsWithQuantity,
  );
  const navigation = useCustomNavigation();

  const [loading, setLoading] = useState(false);

  const orderDate = new Date(order.created_at);
  const now = new Date();
  const timeDifference = now.getTime() - orderDate.getTime();
  const oneHourInMs = 60 * 60 * 1000;

  const canCancel = timeDifference < oneHourInMs;

  const iconByStatus = {
    PENDING: 'bag-handle-outline',
    PACKED: 'cube-outline',
    DELIVERED: 'bag-check-outline',
    CANCELED: 'trash-outline',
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

  const cancelOrder = async () => {
    try {
      setLoading(true);
      const canceledOrder = await orderServices.changeOrderStatus(
        order.id,
        'CANCELED',
      );
      setOrder(canceledOrder);
      updateOrderInStore(canceledOrder);
      Toast.show({
        text1: 'Uspeh',
        text2: 'Uspešno ste otkazali porudžbinu',
        type: 'info',
      });
    } catch (err: any) {
      const {status} = err.response;
      if (status === 403) {
        Toast.show({
          text1: 'Greška',
          text2:
            'Porudžbinu možete otkazati samo u prvih sat vremena od potvrde porudžbine',
          type: 'error',
        });
      } else {
        Toast.show({
          text1: 'Greška',
          text2:
            'Žao nam je, došlo je do greške prilikom otakazivanja porudžbine',
          type: 'error',
        });
      }
      console.log('Error while canceling order', err);
    } finally {
      setLoading(false);
    }
  };

  const promptOrderCancel = () => {
    Alert.alert(
      'Upozorenje',
      'Ova akcija je nepovratna! Da li ste sigurni da želite da otkažete porudžbinu?',
      [
        {
          text: 'Da',
          onPress: cancelOrder,
        },
        {
          text: 'Ne',
          onPress: () => null,
          style: 'cancel',
        },
      ],
      {
        cancelable: true,
      },
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar
        screenName={`Porudžbina - ${formatDateEUtime(order.created_at)}`}
      />
      <ScrollView className="px-4 bg-neutral-50 rounded-t-3xl">
        <View className="gap-6 pt-6 pb-4">
          <CustomText className="text-suplementary-700 text-xl font-bold">
            {formatDateEUtime(order.created_at)}
          </CustomText>
          <View className="gap-4">
            <CustomText className="text-suplementary-700 text-lg font-bold leading-tight">
              Adresa
            </CustomText>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name="location-outline"
                color={colors.suplementary_700}
                size={20}
              />
              <CustomText className="text-suplementary-700 leading-tight">
                {formatOrderAddress(order.address)}
              </CustomText>
            </View>
          </View>
          <View className="gap-4">
            <CustomText className="text-suplementary-700 text-lg font-bold leading-tight">
              Status
            </CustomText>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name={iconByStatus[order.status]}
                color={colors.suplementary_700}
                size={20}
              />
              <CustomText className="text-suplementary-700 leading-tight">
                {textByStatus[order.status]}
              </CustomText>
              <CustomText className="text-suplementary-700 leading-tight">
                {' '}
                {formatDateEUtime(dateByStatus[order.status])}
              </CustomText>
            </View>
          </View>
          <View className="gap-4">
            <CustomText className="text-suplementary-700 text-lg font-bold leading-tight">
              Iznos
            </CustomText>
            <View className="flex-row items-center gap-3">
              <Ionicons
                name="wallet-outline"
                size={20}
                color={colors.suplementary_700}
              />
              <CustomText className="text-suplementary-700 font-medium leading-tight">
                {' '}
                {formatPriceRSD(order.totalPrice)}
              </CustomText>
            </View>
          </View>
          <Button
            text="Poruči ponovo"
            textSize="text-lg"
            rounded="rounded-md"
            paddingVertical="py-5"
            stretched={true}
            isLoading={loading}
            onPress={refetchOrderItems}
          />
          <CustomText className="text-suplementary-700 text-xl font-bold">
            Rezime porudžbine
          </CustomText>
          <View className="flex-row items-center justify-between">
            <CustomText className="text-suplementary-700 text-lg font-bold">
              Naručeni proizvodi
            </CustomText>
            <CustomText className="text-suplementary-500 text-lg font-bold">
              {formatPriceRSD(order.itemsTotalPrice)}
            </CustomText>
          </View>
          <View className="gap-4">
            {order.items.map(i => (
              <OrderItem key={i.id} item={i} />
            ))}
          </View>
          <View className="flex-row items-center justify-between">
            <CustomText className="text-suplementary-700 text-lg font-bold">
              Cena dostave
            </CustomText>
            <CustomText className="text-suplementary-500 text-lg font-bold">
              {formatPriceRSD(order.deliveryTotalPrice)}
            </CustomText>
          </View>
          <View className="h-px w-full bg-suplementary-700/30" />
          <View className="flex-row items-center justify-between">
            <CustomText className="text-suplementary-700 text-lg font-bold">
              Ukupno ( sa PDV-om)
            </CustomText>
            <CustomText className="text-suplementary-500 text-lg font-bold">
              {formatPriceRSD(order.totalPrice)}
            </CustomText>
          </View>
          <View className="h-px w-full bg-suplementary-700/30" />
          <CustomText className="text-suplementary-700 text-xl font-bold">
            Informacije o porudžbini
          </CustomText>
          <View className="gap-2">
            <CustomText className="text-suplementary-700">
              Broj porudžbine: {order.orderNumber}
            </CustomText>
            <CustomText className="text-suplementary-700">
              Vreme porudžbine: {formatDateEUtime(order.created_at)}
            </CustomText>
            <CustomText className="text-suplementary-700">
              Način plaćanja: {textByPaymentType[order.paymentType]}
            </CustomText>
            <CustomText className="text-suplementary-700">
              Status plaćanja: {textByPaymentStatus[order.paymentStatus]}
            </CustomText>
          </View>
          {canCancel && order.status === 'PENDING' && (
            <Button
              text="Otkaži poružbinu"
              bgColor="bg-error"
              textSize="text-lg"
              rounded="rounded-md"
              paddingVertical="py-5"
              stretched={true}
              isLoading={loading}
              onPress={promptOrderCancel}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SingleUserOrder;
