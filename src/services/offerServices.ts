import apiClient from '../api';
import {Offer, OfferEntityType, OfferType} from '../interfaces';

const getOffersWithPagination = async (
  page: number,
  limit: number,
  entityType?: OfferEntityType,
  offerType?: OfferType,
  mainPaige: boolean = false,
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
      mainPaige,
    },
  });
  return response.data;
};

export default {
  getOffersWithPagination,
};
