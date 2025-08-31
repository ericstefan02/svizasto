import {create} from 'zustand';
import {Address, Organization} from '../interfaces';

interface OrganizationStore {
  organizations: Organization[];
  organizationAddresses: Address[];
  alreadyFetchedOrganizationAddresses: boolean;
  setOrganizationAddresses: (addresses: Address[]) => void;
  setOrganizations: (organizations: Organization[]) => void;
  setAlreadyFetchedOrganizationAddresses: (state: boolean) => void;
}

const useOrganizationsStore = create<OrganizationStore>(set => ({
  organizations: [],
  organizationAddresses: [],
  alreadyFetchedOrganizationAddresses: false,
  setOrganizations: organizations => set({organizations}),
  setOrganizationAddresses: organizationAddresses =>
    set({organizationAddresses}),
  setAlreadyFetchedOrganizationAddresses: value =>
    set({alreadyFetchedOrganizationAddresses: value}),
}));

export default useOrganizationsStore;
