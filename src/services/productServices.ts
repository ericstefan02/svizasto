import apiClient from '../api';
import {PriceRangeResponse, Product} from '../interfaces';

const getProductsWithPagination = async (
  page: number,
  limit: number,
  name?: string,
  categoryId?: number,
  supplierId?: number,
  minPrice?: number,
  maxPrice?: number,
): Promise<{items: Product[]; total: number}> => {
  const response = await apiClient.get<{items: Product[]; total: number}>(
    'item',
    {
      params: {
        page,
        limit,
        name,
        categoryId,
        supplierId,
        minPrice,
        maxPrice,
      },
    },
  );
  return response.data;
};

const getProductById = async (id: number): Promise<Product> => {
  const response = await apiClient.get<Product>(`item/${id}`);
  return response.data;
};

const getLiveProductsByIds = async (itemIds: number[]): Promise<Product[]> => {
  const response = await apiClient.put<Product[]>(
    'item/sync-cart-items',
    itemIds,
  );
  return response.data;
};

const getItemsInCategoryPriceRange = async (categoryId: number | undefined) => {
  const response = await apiClient<PriceRangeResponse>('item/price-range', {
    params: {
      categoryId,
    },
  });
  return response.data;
};

export default {
  getProductsWithPagination,
  getProductById,
  getLiveProductsByIds,
  getItemsInCategoryPriceRange,
};
