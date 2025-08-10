import apiClient from '../api';
import {Category} from '../interfaces';

const getAllParentCategories = async (): Promise<Category[]> => {
  const response = await apiClient.get<Category[]>('category/all-parents');
  return response.data;
};

export default {
  getAllParentCategories,
};
