import apiClient from '../api';
import {DeliveryPlan} from '../interfaces';

const getDeliveryPlanForOrder = async (
  totalItemsWeight: number,
  cityId: number,
): Promise<DeliveryPlan> => {
  const response = await apiClient.get<DeliveryPlan>(
    'courier/suitable-delivery-plan',
    {
      params: {
        totalItemsWeight,
        cityId,
      },
    },
  );
  return response.data;
};

const getAverageDeliveryPriceForWeight = async (
  totalItemsWeight: number,
): Promise<number> => {
  const response = await apiClient.get<number>(
    'courier/average-delivery-plan-price',
    {
      params: {totalItemsWeight},
    },
  );
  return response.data;
};

export default {
  getDeliveryPlanForOrder,
  getAverageDeliveryPriceForWeight,
};
