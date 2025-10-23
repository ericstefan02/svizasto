import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import useCartStore from '../stores/useCartStore';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  Platform,
  Pressable,
  View,
} from 'react-native';
import {
  CartProduct,
  CreateOrder,
  PaymentOption,
  PaymentType,
  Address,
} from '../interfaces';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {colors} from '../configs/colors.js';
import Button from '../components/common/Button';
import CartProductCard from '../components/products/CartProductCard';
import useUserStore from '../stores/useUserStore';
import Toast from 'react-native-toast-message';
import CustomModal from '../components/common/CustomModal';
import CustomSwipeButton from '../components/common/CustomSwipeButton';
import {useUserAddresses} from '../hooks/useUserAddresses';
import CustomSelectModal from '../components/common/CustomSelectModal';
import {formatPriceRSD, formatUserAddress} from '../utils/index';
import orderServices from '../services/orderServices';
import Input from '../components/common/Input';
import useCommonStore from '../stores/useCommonStore';
import productServices from '../services/productServices';
import CustomText from '../components/common/CustomText';
import {useDeliveryPlan} from '../hooks/useDeliveryPlan';

const Cart: React.FC = () => {
  const navigation = useCustomNavigation();

  const products = useCartStore(state => state.products);
  const clearProducts = useCartStore(state => state.clearProducts);
  const updateProductsPrices = useCartStore(state => state.updatePrices);

  const fullProductsPrice = useMemo(() => {
    return products
      .reduce(
        (total, item) =>
          total + item.quantity * (item.actionPrice || item.price),
        0,
      )
      .toFixed(2);
  }, [products]);

  const user = useUserStore(state => state.user);
  const favoritePaymentMethod = useUserStore(
    state => state.favoritePaymentMethod,
  );
  const favoriteAddress = useUserStore(state => state.favoriteAddress);
  const setFavoritePaymentMethod = useUserStore(
    state => state.setFavoritePaymentMethod,
  );
  const setFavoriteAddress = useUserStore(state => state.setFavoriteAddress);

  const {addresses} = useUserAddresses(true);

  const isCartSynced = useCommonStore(state => state.syncedCart);
  const setIsCartSynced = useCommonStore(state => state.setSyncedCart);

  const [showDeliveryPriceWarningModal, setShowDeliveryPriceWarningModal] =
    useState(false);

  useEffect(() => {
    const syncCart = async () => {
      const productsIds = products.map(p => p.id);
      try {
        const liveProducts = await productServices.getLiveProductsByIds(
          productsIds,
        );
        updateProductsPrices(liveProducts);
        setIsCartSynced(true);
        console.log('Sync cart items run');
      } catch (err) {
        console.log('Error while fetching live products');
      }
    };
    if (!isCartSynced && products.length) {
      syncCart();
    }
  }, [isCartSynced, products, setIsCartSynced, updateProductsPrices]);

  // TODO: prosiriti ovo sa karticama
  const paymentOptions: PaymentOption[] = [
    {
      text: 'Pouzećem',
      value: 'CASH',
      icon: 'cash',
    },
  ];

  const [paymentMethod, setPaymentMethod] = useState<PaymentOption | null>(
    null,
  );
  const [paymentMethodError, setPaymentMethodError] = useState<string>('');

  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);

  const [selectedAddressError, setSelectedAddressError] = useState<string>('');

  const [note, setNote] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (favoritePaymentMethod) {
      setPaymentMethod(favoritePaymentMethod);
    }
    if (favoriteAddress) {
      setSelectedAddress(favoriteAddress);
    }
  }, [favoriteAddress, favoritePaymentMethod]);

  const [showFinishOrderModal, setShowFinishOrderModal] =
    useState<boolean>(false);

  const {deliveryPlan, loadingDeliveryPlan, averageDeliveryPlanPrice} =
    useDeliveryPlan(selectedAddress);

  const fullPrice = useMemo(() => {
    const subtotal = parseFloat(fullProductsPrice);
    const finalPrice =
      subtotal +
      (deliveryPlan?.price ? deliveryPlan?.price : averageDeliveryPlanPrice);
    return finalPrice.toFixed(2);
  }, [fullProductsPrice, deliveryPlan, averageDeliveryPlanPrice]);

  const renderCartItem: ListRenderItem<CartProduct> = useCallback(
    ({item, index}) => {
      return (
        <CartProductCard
          product={item}
          wrapperClassName={index ? 'mt-4' : ''}
        />
      );
    },
    [],
  );

  const renderCartFooter = () => {
    if (!products.length) {
      return null;
    }

    return (
      <View className="my-4 gap-3 px-2">
        <CustomText className="text-lg font-medium text-suplementary-700">
          Pregled računa
        </CustomText>
        <View className="flex-row items-center justify-between">
          <CustomText className="text-suplementary-700">
            Cena artikala ( sa PDV-om )
          </CustomText>
          <CustomText className="text-suplementary-700 font-medium">
            {formatPriceRSD(fullProductsPrice)}
          </CustomText>
        </View>
        <View className="flex-row items-center justify-between">
          <CustomText className="text-suplementary-700">
            {!deliveryPlan
              ? 'Procenjena cena dostave'
              : 'Cena dostave ( sa PDV-om )'}
          </CustomText>
          <View className="flex-row gap-3 items-center">
            {loadingDeliveryPlan &&
            !deliveryPlan &&
            !averageDeliveryPlanPrice ? (
              <ActivityIndicator
                className="min-w-[64px]"
                color={colors.suplementary_500}
              />
            ) : (
              <CustomText className="text-suplementary-700 font-medium">
                {formatPriceRSD(
                  deliveryPlan?.price || averageDeliveryPlanPrice,
                )}
              </CustomText>
            )}
            {!deliveryPlan && !!averageDeliveryPlanPrice && (
              <Pressable
                onPress={() => {
                  setShowDeliveryPriceWarningModal(true);
                }}>
                <Ionicons
                  name="alert-circle-outline"
                  size={32}
                  color={colors.error_rose}
                />
              </Pressable>
            )}
          </View>
        </View>
        <View className="w-full bg-suplementary-700/30 h-px" />
        <View className="flex-row items-center justify-between">
          <CustomText className="text-suplementary-700">
            Ukupna cena ( sa PDV-om )
          </CustomText>
          <CustomText className="text-suplementary-700 font-medium">
            {formatPriceRSD(fullPrice)}
          </CustomText>
        </View>
      </View>
    );
  };

  const renderListEmpty = () => {
    return (
      <View className="items-center justify-center gap-4">
        <MaterialCommunityIcons
          name="cart-remove"
          color={colors.suplementary_500}
          size={116}
        />
        <CustomText className="text-suplementary-700 text-center font-semibold text-3xl">
          Vaša korpa je prazna.
        </CustomText>
        <Button
          type="outlined"
          text="Pregledaj proizvode"
          onPress={() => {
            navigation.navigate('Categories');
          }}
        />
      </View>
    );
  };

  const handleOrder = async () => {
    if (!user) {
      Toast.show({
        text1: 'Greška',
        text2: 'Porudžbinu mogu izvršiti samo registrovani korisniici',
        type: 'error',
      });
      navigation.navigate('Login');
      return;
    }
    setShowFinishOrderModal(true);
  };

  const checkOrderDetails = () => {
    const isAddressValid = !!selectedAddress;
    if (!isAddressValid) {
      setSelectedAddressError('Adresa je obavezna');
    }
    const isPaymentMethodValid = !!paymentMethod;
    if (!isPaymentMethodValid) {
      setPaymentMethodError('Način plaćanja je obavezan');
    }

    return isAddressValid && isPaymentMethodValid;
  };

  const formatItemsForOrder = (productsForOrder: CartProduct[]) => {
    return productsForOrder.map(p => ({
      id: p.id,
      name: p.name,
      picture: p.picture,
      price: p.actionPrice ? +p.actionPrice : +p.price,
      marketPrice: p.marketPrice ? +p.marketPrice : null,
      weight: +p.weight,
      unit: p.unit,
      quantity: p.quantity,
    }));
  };

  const finishTheOrder = async () => {
    const isValid = checkOrderDetails();
    if (!isValid) {
      return;
    }
    try {
      setLoading(true);

      const body: CreateOrder = {
        userId: user?.id as string,
        paymentType: paymentMethod?.value as PaymentType,
        address: {
          id: selectedAddress!.id,
          street: selectedAddress!.street,
          cityName: selectedAddress!.city.name,
          districtName: selectedAddress!.district?.name,
          type: selectedAddress!.type,
          label: selectedAddress!.label,
        },
        items: formatItemsForOrder(products),
        notes: note,
        deliveryPlanId: deliveryPlan!.id,
      };

      await orderServices.createAnOrder(body);

      if (!favoriteAddress && selectedAddress) {
        setFavoriteAddress(selectedAddress);
      }
      if (!favoritePaymentMethod && paymentMethod) {
        setFavoritePaymentMethod(paymentMethod);
      }
      navigation.navigate('Home');
      Toast.show({
        type: 'success',
        text1: 'Uspeh',
        visibilityTime: 8000,
        text2:
          'Porudžbina je uspešno obavljena. Detalji su poslati na mejl, a možete je pregledati i u sekciji Istorija porudžbina u okviru Mog profila.',
        onHide() {
          clearProducts();
        },
      });
    } catch (err: any) {
      console.log('Error while creating order', err);
      const {status, data} = err.response;
      if (status === 400) {
        const match = data.message.match(/"(.*?)"/);
        const extractedItem = match[1];
        if (extractedItem) {
          Toast.show({
            type: 'error',
            text1: 'Greška',
            visibilityTime: 6000,
            text2: `Žao nam je, artikal: ${extractedItem} trenutno nije na lageru.`,
          });
        }
        return;
      }
      Toast.show({
        type: 'error',
        text1: 'Greška',
        visibilityTime: 6000,
        text2:
          'Žao nam je, došlo je do greške prilikom kreiranja vaše porudžbine, molimo Vas probajte ponovo kasnije.',
      });
    } finally {
      setLoading(false);
      setShowFinishOrderModal(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar screenName="Korpa" />
      <View className="flex-1 bg-neutral-50 rounded-t-3xl">
        <FlatList
          data={products}
          className="px-4 my-3"
          renderItem={renderCartItem}
          ListFooterComponent={renderCartFooter}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerClassName={`${products.length ? '' : 'my-auto'} py-1`}
          ListEmptyComponent={renderListEmpty}
        />
        {!!products.length && (
          <View className="mt-auto w-full h-[72px] bg-suplementary-100 flex-row items-center justify-between px-12">
            <View>
              <CustomText className="text-suplementary-700 font-semibold text-sm">
                Ukupna cena:
              </CustomText>
              {loadingDeliveryPlan &&
              !deliveryPlan &&
              !averageDeliveryPlanPrice ? (
                <ActivityIndicator size={32} color={colors.suplementary_500} />
              ) : (
                <CustomText className="text-suplementary-500 font-black text-3xl">
                  {formatPriceRSD(fullPrice)}
                </CustomText>
              )}
            </View>
            <Button
              text="Poruči"
              textSize="text-lg"
              type="outlined"
              onPress={handleOrder}
            />
          </View>
        )}
      </View>
      <CustomModal
        isVisible={showFinishOrderModal}
        onClose={() => {
          setShowFinishOrderModal(false);
        }}
        title="Završi kupovinu"
        modalType="FINISH_ORDER">
        <View className="gap-4">
          <CustomText className="text-lg font-semibold text-suplementary-700">
            Adresa dostave
          </CustomText>
          <CustomSelectModal
            items={addresses}
            itemText={formatUserAddress}
            errorMessage={selectedAddressError}
            modalTitle="Adrese"
            selectText="Izaberite adresu dostave"
            itemsEmptyMessage="Nemate sačuvanih adresa"
            // TODO: isključiti za prvu verziju, pa dodati kasnije
            // additionalControlButtonText="Dodaj adresu"
            onAdditionalControlButtonPress={() => {
              navigation.navigate('AddressCreationScreen');
              if (Platform.OS === 'ios') {
                setShowFinishOrderModal(false);
              }
            }}
            selectedValue={selectedAddress}
            onSelect={address => {
              setSelectedAddress(address);
              setSelectedAddressError('');
            }}
            onClear={() => {
              setSelectedAddress(null);
            }}
          />
          {/* TODO: dodati za kartice nekad */}
          <CustomText className="text-lg font-semibold text-suplementary-700">
            Način plaćanja
          </CustomText>
          <CustomSelectModal
            items={paymentOptions}
            itemText="text"
            errorMessage={paymentMethodError}
            itemIconKey="icon"
            selectText="Odaberite način plaċanja"
            selectedValue={paymentMethod}
            onSelect={method => {
              setPaymentMethod(method);
              setPaymentMethodError('');
            }}
            onClear={() => {
              setPaymentMethod(null);
            }}
          />
          <CustomText className="text-lg font-semibold text-suplementary-700">
            Napomena
          </CustomText>
          <Input
            value={note}
            onChangeText={setNote}
            placeholder="Unesite napomenu"
            multiline={true}
            numberOfLines={4}
          />
          <CustomSwipeButton
            title="Prevuci za porudžbinu"
            onSwipeSuccess={finishTheOrder}
            loading={loading}
          />
        </View>
      </CustomModal>
      <CustomModal
        title="Upozorenje"
        isVisible={showDeliveryPriceWarningModal}
        centeredContent
        onClose={() => {
          setShowDeliveryPriceWarningModal(false);
        }}>
        <CustomText className="text-suplementary-700 font-medium text-center">
          Poštovani, dok ne odaberete tačnu adresu dostave, prikazana je
          prosečna cena dostave za ovu težinu proizvoda u svim gradovima. Molimo
          vas da klikom na dugme poruči izaberete adresu kako biste videli tačan
          iznos dostave.
        </CustomText>
      </CustomModal>
    </SafeAreaView>
  );
};

export default Cart;
