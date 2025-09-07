import apiClient from '../api';
import {Offer, OfferEntityType, OfferType} from '../interfaces';

const getOffersWithPagination = async (
  entityType: OfferEntityType,
  offerType: OfferType,
  limit: number = 12,
  page: number = 1,
): Promise<{
  offers: Offer[];
  total: number;
}> => {
  const response = await apiClient.get<{
    offers: Offer[];
    total: number;
  }>('offer', {
    params: {
      entityType,
      offerType,
      limit,
      page,
    },
  });
  return response.data;
};

export default {
  getOffersWithPagination,
};
