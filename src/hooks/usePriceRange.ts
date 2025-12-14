import {useEffect, useState} from 'react';
import {PriceRangeResponse} from '../interfaces';
import productServices from '../services/productServices';

const FALLBACK_PRICES = {
  min: 0,
  max: 99999,
};

export const usePriceRange = (categoryId: number | undefined) => {
  const [priceRange, setPriceRange] = useState<PriceRangeResponse>({
    maxPrice: FALLBACK_PRICES.max,
    minPrice: FALLBACK_PRICES.min,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [fetchedCategoryId, setFetchedCategoryId] = useState<
    number | undefined | null
  >(null);
  useEffect(() => {
    const fetchPriceRange = async () => {
      setIsLoading(true);

      try {
        const response = await productServices.getItemsInCategoryPriceRange(
          categoryId,
        );
        if (response) {
          setFetchedCategoryId(categoryId);
          setPriceRange(response);
        }
      } catch (error) {
        console.error('Failed to fetch price range:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPriceRange();
  }, [categoryId]);

  return {
    min: priceRange.minPrice,
    max: priceRange.maxPrice,
    isPriceRangeLoading: isLoading || categoryId !== fetchedCategoryId,
  };
};
