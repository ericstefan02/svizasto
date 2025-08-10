import {create} from 'zustand';
import {Organization} from '../interfaces';

interface OrganizationStore {
  organizations: Organization[];
  setOrganizations: (organizations: Organization[]) => void;
}

const useOrganizationsStore = create<OrganizationStore>(set => ({
  organizations: [],
  setOrganizations: organizations => set({organizations}),
}));

export default useOrganizationsStore;
