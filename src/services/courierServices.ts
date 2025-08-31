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

export default {
  getDeliveryPlanForOrder,
};
