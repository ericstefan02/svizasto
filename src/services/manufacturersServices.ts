import apiClient from '../api';
import {Manufacturer, supplierLevel} from '../interfaces';

const getManufacturersWithPagination = async (
  page: number,
  limit: number,
  level: supplierLevel,
  name?: string,
): Promise<{suppliers: Manufacturer[]; total: number}> => {
  const response = await apiClient.get<{
    suppliers: Manufacturer[];
    total: number;
  }>('supplier', {
    params: {
      page,
      limit,
      level,
      name,
    },
  });
  return response.data;
};

const getManufacturerByCategoryId = async (
  categoryId: number,
): Promise<Manufacturer[]> => {
  const response = await apiClient.get<Manufacturer[]>('supplier/by-category', {
    params: {categoryId},
  });
  return response.data;
};

const getAllManufacturers = async (): Promise<Manufacturer[]> => {
  const response = await apiClient.get<Manufacturer[]>('supplier/all');
  return response.data;
};

export default {
  getManufacturersWithPagination,
  getManufacturerByCategoryId,
  getAllManufacturers,
};
