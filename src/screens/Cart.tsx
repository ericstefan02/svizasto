import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import useCartStore from '../stores/useCartStore';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {FlatList, ListRenderItem, Text, View} from 'react-native';
import {CartProduct} from '../interfaces';
import {useCallback, useMemo} from 'react';
import {colors} from '../configs/colors';
import Button from '../components/common/Button';
import CartProductCard from '../components/products/CartProductCard';

const Cart: React.FC = () => {
  const products = useCartStore(state => state.products);

  const fullProductsPrice = useMemo(() => {
    return products
      .reduce((total, item) => total + item.quantity * item.price, 0)
      .toFixed(2);
  }, [products]);

  const navigation = useCustomNavigation();

  const renderItem: ListRenderItem<CartProduct> = useCallback(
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

  const renderListEmpty = () => {
    return (
      <View className="items-center justify-center gap-4">
        <MaterialCommunityIcons
          name="cart-remove"
          color={colors.secondary_500}
          size={116}
        />
        <Text className="text-neutral-50 text-center font-semibold text-3xl">
          Vaša korpa je prazna.
        </Text>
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

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName="Korpa" />
      <FlatList
        data={products}
        className="px-4 my-4"
        renderItem={renderItem}
        keyExtractor={item => item.name}
        showsVerticalScrollIndicator={false}
        contentContainerClassName={products.length ? '' : 'my-auto'}
        ListEmptyComponent={renderListEmpty}
      />
      {!!products.length && (
        <View className="mt-auto w-full h-[72px] bg-primary-800 flex-row items-center justify-around">
          <View>
            <Text className="text-neutral-50 font-semibold text-sm">
              Ukupna cena:
            </Text>
            <Text className="text-neutral-50 font-black text-3xl">
              {fullProductsPrice} din
            </Text>
          </View>
          <Button text="Poruči" type="outlined" />
        </View>
      )}
    </SafeAreaView>
  );
};

export default Cart;
