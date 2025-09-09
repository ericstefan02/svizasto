import apiClient from '../api';
import {AppVersions} from '../interfaces';

const getAppVersions = async (): Promise<AppVersions> => {
  const response = await apiClient.get('app-version/latest');
  return response.data;
};

export default {
  getAppVersions,
};
