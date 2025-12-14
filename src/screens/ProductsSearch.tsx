import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomRoute} from '../hooks/useCustomRoute';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import Input from '../components/common/Input';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {ActivityIndicator, FlatList, ListRenderItem, View} from 'react-native';
import {Category, Product, ProductSearchFilters} from '../interfaces';
import SearchProductCard from '../components/products/SearchProductCard';
import productServices from '../services/productServices';
import {useDebouncedState} from '../hooks/useDebouncedState';
import EmptyProductsFlatList from '../components/products/EmptyProductsFlatList';
import {colors} from '../configs/colors';
import usePagination from '../hooks/usePagination';
import CartShortcut from '../components/products/CartShortcut';
import Tabs from '../components/common/HorizontalTabs';
import useManufacturersStore from '../stores/useManufacturersStore';
import ProductsFilters from '../components/products/ProductFilters';
import {usePriceRange} from '../hooks/usePriceRange';
import {useCustomNavigation} from '../hooks/useCustomNavigation';

const LIMIT = 15;
const SEARCH_DELAY = 300;

const ProductsSearch: React.FC = () => {
  const navigation = useCustomNavigation();
  const route = useCustomRoute<'ProductsSearch'>();
  const category = route.params?.category;
  const [supplierId, setSupplierId] = useState(route.params?.manufacturerId);

  const [categoryId, setCategoryId] = useState(
    category?.id === 0 ? undefined : category?.id,
  );

  const {min, max, isPriceRangeLoading} = usePriceRange(categoryId);

  const [isPriceFilterApplied, setIsPriceFilterApplied] = useState(false);

  const productsFlatList = useRef<FlatList<Product>>(null);

  const scrollFlatListToTop = () => {
    productsFlatList.current?.scrollToOffset({offset: 0, animated: true});
  };

  useEffect(() => {
    setIsPriceFilterApplied(false);
  }, [categoryId]);

  useEffect(() => {
    setMinPrice(min);
    setMaxPrice(max);
  }, [min, max]);

  const [minPrice, setMinPrice] = useState(min);
  const [maxPrice, setMaxPrice] = useState(max);

  const lastFetchedParams = useRef<string>('');

  const parentCategoryTab = useMemo(() => {
    if (category) {
      return {...category, name: 'Svi proizvodi'};
    }
    return undefined;
  }, [category]);

  const premiumManufacturers = useManufacturersStore(
    state => state.premiumManufacturers,
  );

  const allCategories = useMemo(() => {
    return [
      ...(parentCategoryTab ? [parentCategoryTab] : []),
      ...(category?.childCategories?.length ? category.childCategories : []),
    ];
  }, [category, parentCategoryTab]);

  const [activeCategoryTab, setActiveCategoryTab] = useState<Category>(
    parentCategoryTab as Category,
  );

  const [search, setSearch] = useState<string>('');
  const [isFiltersModalVisible, setIsFiltersModalVisible] =
    useState<boolean>(false);

  const {page, setTotal, loading, setLoading, increasePageIfPossible, setPage} =
    usePagination({limit: LIMIT});

  const [loadingFirstPage, setLoadingFirstPage] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);

  const debouncedSearch = useDebouncedState(search, SEARCH_DELAY);

  const onCategoryTabPress = useCallback(
    (categoryParam: Category) => {
      if (
        categoryParam.childCategories.length &&
        categoryParam.id !== category?.id
      ) {
        navigation.push('ProductsSearch', {category: categoryParam});
        return;
      }
      setActiveCategoryTab(categoryParam);
      setPage(1);
      scrollFlatListToTop();
      setCategoryId(categoryParam.id);
    },
    // ovo je dodato zbog category id-ja
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setPage, setCategoryId, navigation],
  );

  useEffect(() => {
    const shouldBeVisible = (loading || isPriceRangeLoading) && page === 1;

    if (shouldBeVisible) {
      setLoadingFirstPage(true);
    } else {
      const timer = setTimeout(() => {
        setLoadingFirstPage(false);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [loading, isPriceRangeLoading, page]);

  const renderItem: ListRenderItem<Product> = useCallback(({item, index}) => {
    return (
      <SearchProductCard holderClassName={index ? 'mt-4' : ''} product={item} />
    );
  }, []);

  const handleSearchInput = (val: string) => {
    if (val !== search) {
      setPage(1);
      scrollFlatListToTop();
    }
    setSearch(val);
  };

  const handleApplyFilters = (filters: ProductSearchFilters) => {
    const {
      manufacturer,
      minPrice: minPriceFilter,
      maxPrice: maxPriceFilter,
    } = filters;
    setSupplierId(manufacturer?.id);
    setMinPrice(minPriceFilter);
    setMaxPrice(maxPriceFilter);
    setIsPriceFilterApplied(true);
    setPage(1);
    scrollFlatListToTop();
    setIsFiltersModalVisible(false);
  };

  const handleResetFilters = () => {
    setPage(1);
    scrollFlatListToTop();
    setSupplierId(undefined);
    setMinPrice(min);
    setMaxPrice(max);
    setIsPriceFilterApplied(false);
    setIsFiltersModalVisible(false);
  };

  useEffect(() => {
    const fetchItems = async () => {
      if (loading || isPriceRangeLoading) {
        return;
      }

      const effectiveMin = isPriceFilterApplied ? minPrice : min;
      const effectiveMax = isPriceFilterApplied ? maxPrice : max;

      const currentParams = JSON.stringify({
        page,
        LIMIT,
        debouncedSearch,
        categoryId,
        supplierId,
        min: effectiveMin,
        max: effectiveMax,
      });

      if (lastFetchedParams.current === currentParams) {
        return;
      }

      try {
        setLoading(true);
        lastFetchedParams.current = currentParams;
        const response = await productServices.getProductsWithPagination(
          page,
          LIMIT,
          debouncedSearch,
          categoryId,
          supplierId,
          effectiveMin,
          effectiveMax,
        );
        if (page === 1) {
          setProducts(response.items);
        } else {
          setProducts(prevProducts => [...prevProducts, ...response.items]);
        }
        setTotal(response.total);
      } catch (err) {
        console.log('Error while fetching products');
        lastFetchedParams.current = '';
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
    // ovo je dodato zbog loading state-a
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    page,
    debouncedSearch,
    isPriceRangeLoading,
    categoryId,
    supplierId,
    minPrice,
    maxPrice,
    setLoading,
    setTotal,
    isPriceFilterApplied,
    min,
    max,
  ]);

  const returnScreenName = () => {
    if (category) {
      return category.name;
    }
    if (supplierId) {
      const manufacturer = premiumManufacturers.find(m => m.id === supplierId);
      if (manufacturer) {
        return `Svi proizvodi - ${manufacturer.name}`;
      }
    }
    return 'Svi proizvodi';
  };

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100 relative">
      <HeaderBasicBar screenName={returnScreenName()} />
      <View className="flex-1 bg-neutral-50 pt-6 rounded-t-3xl">
        <Input
          value={search}
          onChangeText={handleSearchInput}
          placeholder="Pretraži proizvode"
          prependIcon="search-outline"
          appendIcon="options-outline"
          appendIconPress={() => {
            setIsFiltersModalVisible(true);
          }}
          holderClassName="px-4 mb-2"
          radius={24}
        />
        {!!category?.childCategories.length && (
          <View>
            <Tabs
              onTabPress={onCategoryTabPress}
              activeTab={activeCategoryTab}
              tabs={allCategories}
              tabText="name"
              wrapperClassName="mt-4 mb-2"
            />
          </View>
        )}
        <FlatList
          ref={productsFlatList}
          className="px-4 my-3"
          data={products}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          onEndReached={increasePageIfPossible}
          showsVerticalScrollIndicator={false}
          contentContainerClassName={`${products.length ? '' : 'my-auto'} py-1`}
          ListEmptyComponent={
            <EmptyProductsFlatList loading={loading || isPriceRangeLoading} />
          }
          ListFooterComponent={
            <>
              {loading && page > 1 && (
                <ActivityIndicator
                  className="my-4"
                  size="large"
                  color={colors.suplementary_500}
                />
              )}
            </>
          }
        />
        {loadingFirstPage && (
          <View className="absolute top-0 bottom-0 left-0 right-0 items-center justify-center bg-neutral-50/50 rounded-t-3xl z-50">
            <ActivityIndicator size="large" color={colors.suplementary_500} />
          </View>
        )}
      </View>
      <CartShortcut />
      <ProductsFilters
        categoryId={categoryId}
        supplierId={supplierId}
        isModalVisible={isFiltersModalVisible}
        minPriceProp={min}
        maxPriceProp={max}
        onModalClose={() => {
          setIsFiltersModalVisible(false);
        }}
        onApplyFilters={handleApplyFilters}
        onResetFilters={handleResetFilters}
        loading={loading}
      />
    </SafeAreaView>
  );
};

export default ProductsSearch;
