import apiClient from '../api';
import {Organization} from '../interfaces';

const getAllOrganizations = async (): Promise<{
  organizations: Organization[];
  total: number;
}> => {
  const response = await apiClient.get<{
    organizations: Organization[];
    total: number;
  }>('organization/all');
  return response.data;
};

export default {
  getAllOrganizations,
};
