// za sada, u ponudama ce se prikazivati samo proizvodi
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBar from '../components/layout/HeaderBar';
import BottomNavigationBar from '../components/layout/BottomNavigationBar';
import usePagination from '../hooks/usePagination';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {JSX, useCallback, useEffect, useState} from 'react';
import {Offer, OfferEntityType, Product} from '../interfaces';
import offerServices from '../services/offerServices';
import ProductOfferCard from '../components/offers/ProductOfferCard';
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  Pressable,
  View,
} from 'react-native';
import {colors} from '../configs/colors';
import EmptyOffersFlatList from '../components/offers/EmptyOffersFlatList';
import TitleText from '../components/common/TitleText';
import CustomText from '../components/common/CustomText';
import {useCustomNavigation} from '../hooks/useCustomNavigation';

const LIMIT = 10;

const Offers: React.FC = () => {
  const navigation = useCustomNavigation();
  const {page, loading, setLoading, setTotal, increasePageIfPossible} =
    usePagination({limit: LIMIT});

  const [offers, setOffers] = useState<Offer[]>([]);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        setLoading(true);
        const response = await offerServices.getOffersWithPagination(
          page,
          LIMIT,
        );
        if (page === 1) {
          setOffers(response.offers);
        } else {
          setOffers(prevOffers => [...prevOffers, ...response.offers]);
        }
        setTotal(response.total);
      } catch (err) {
        console.log('Error while fetching offers', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, [page, setLoading, setTotal]);

  const renderItem: ListRenderItem<Offer> = useCallback(({item, index}) => {
    const renderProduct = (product: Product) => {
      return (
        <ProductOfferCard
          product={product}
          holderClassName={index > 1 ? 'mt-4' : ''}
        />
      );
    };
    const renderFunctionByType: Partial<
      Record<OfferEntityType, (entity: any) => JSX.Element | null>
    > = {
      ITEM: (i: Offer) => renderProduct(i.entity as Product),
    };
    const renderFunction = renderFunctionByType[item.entityType];
    return renderFunction ? renderFunction(item) : null;
  }, []);

  const renderHeader = () => {
    if (!offers.length) {
      return null;
    }
    return (
      <View className="flex-row items-center justify-between -mx-2 mt-2 mb-4">
        <TitleText text="Najbolje ponude za Vas" />
        <Pressable
          className="flex-row items-center gap-2"
          onPress={() => {
            navigation.navigate('Categories');
          }}>
          <CustomText className="leading-tight font-medium text-suplementary-500">
            Pogledaj sve
          </CustomText>
          <Ionicons
            name="arrow-forward-outline"
            color={colors.suplementary_500}
          />
        </Pressable>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBar />
      <View className="flex-1 bg-neutral-50 rounded-t-3xl">
        <FlatList
          className="px-4 my-3"
          data={offers}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          columnWrapperClassName="justify-between"
          onEndReached={increasePageIfPossible}
          showsVerticalScrollIndicator={false}
          contentContainerClassName={`${
            offers.length ? 'px-2' : 'my-auto'
          } py-1`}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={<EmptyOffersFlatList loading={loading} />}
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
      <BottomNavigationBar activeTab="Offers" />
    </SafeAreaView>
  );
};

export default Offers;
