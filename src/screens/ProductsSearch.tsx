import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomRoute} from '../hooks/useCustomRoute';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import Input from '../components/common/Input';
import {useCallback, useEffect, useState} from 'react';
import {ActivityIndicator, FlatList, ListRenderItem, View} from 'react-native';
import {Product} from '../interfaces';
import SearchProductCard from '../components/products/SearchProductCard';
import productServices from '../services/productServices';
import {useDebouncedState} from '../hooks/useDebouncedState';
import EmptyProductsFlatList from '../components/products/EmptyProductsFlatList';
import {colors} from '../configs/colors';
import usePagination from '../hooks/usePagination';
import CartShortcut from '../components/products/CartShortcut';

const LIMIT = 8;
const SEARCH_DELAY = 300;

const ProductsSearch: React.FC = () => {
  const route = useCustomRoute<'ProductsSearch'>();
  const category = route.params?.category;

  const categoryId = category?.id === 0 ? undefined : category?.id; // ako je id nula, to znaci da se pretrazuju svi proizvodi

  const [search, setSearch] = useState<string>('');

  const {page, setTotal, loading, setLoading, increasePageIfPossible, setPage} =
    usePagination({limit: LIMIT});

  const [products, setProducts] = useState<Product[]>([]);

  const debouncedSearch = useDebouncedState(search, SEARCH_DELAY);

  const renderItem: ListRenderItem<Product> = useCallback(({item, index}) => {
    return (
      <SearchProductCard holderClassName={index ? 'mt-4' : ''} product={item} />
    );
  }, []);

  const handleSearchInput = (val: string) => {
    if (val !== search) {
      setPage(1);
    }
    setSearch(val);
  };

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const response = await productServices.getProductsWithPagination(
          page,
          LIMIT,
          debouncedSearch,
          categoryId,
        );
        if (page === 1) {
          setProducts(response.items);
        } else {
          setProducts(prevProducts => [...prevProducts, ...response.items]);
        }
        setTotal(response.total);
      } catch (err) {
        console.log('Error while fetching products');
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [page, debouncedSearch, categoryId, setLoading, setTotal]);

  return (
    <SafeAreaView className="flex-1 bg-primary-700 relative">
      <HeaderBasicBar screenName={category?.name || 'Svi proizvodi'} />
      <View className="flex-1">
        <Input
          value={search}
          onChangeText={handleSearchInput}
          placeholder="Pretraži proizvode"
          appendIcon="search-outline"
          holderClassName="px-4 mt-2"
        />
        <FlatList
          className="px-4 my-4"
          data={products}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          onEndReached={increasePageIfPossible}
          showsVerticalScrollIndicator={false}
          contentContainerClassName={products.length ? '' : 'my-auto'}
          ListEmptyComponent={<EmptyProductsFlatList loading={loading} />}
          ListFooterComponent={
            <>
              {loading && (
                <ActivityIndicator
                  className="my-4"
                  size="large"
                  color={colors.secondary_500}
                />
              )}
            </>
          }
        />
      </View>
      <CartShortcut />
    </SafeAreaView>
  );
};

export default ProductsSearch;
