import apiClient from '../api';
import {CreateOrder, Order} from '../interfaces';

const createAnOrder = async (body: CreateOrder): Promise<Order> => {
  const response = await apiClient.post<Order>('order', body);
  return response.data;
};

const getOrdersWithPagination = async (
  page: number,
  limit: number,
  userId: string,
): Promise<{orders: Order[]; total: number}> => {
  const response = await apiClient.get<{orders: Order[]; total: number}>(
    'order',
    {
      params: {page, limit, userId},
    },
  );
  return response.data;
};

export default {
  createAnOrder,
  getOrdersWithPagination,
};
