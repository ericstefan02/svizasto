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
  useEffect(() => {
    const fetchPriceRange = async () => {
      const response = await productServices.getItemsInCategoryPriceRange(
        categoryId,
      );
      if (response) {
        setPriceRange(response);
      }
    };
    fetchPriceRange();
  }, [categoryId]);

  return {
    min: priceRange.minPrice,
    max: priceRange.maxPrice,
  };
};
