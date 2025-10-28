export interface BottomNavigationTab {
  text: string;
  screen: string;
  icon: string;
}

export type nutriScoreType = 'A' | 'B' | 'C' | 'D' | 'E';

export interface Product {
  id: number;
  name: string;
  price: number;
  actionPrice: number | null;
  marketPrice: number | null;
  weight: number;
  brutoWeight: number | null;
  unit: string;
  nutriScore: nutriScoreType | null;
  info: string;
  picture: string;
  category: Category;
  supplier: Manufacturer;
  lagerQuantity: number | null;
  maxPerOrderQuantity: number | null;
  onAction: boolean;
  offer: Offer | null;
}

export interface CartProduct extends Product {
  quantity: number;
}

export interface Category {
  id: number;
  name: string;
  picture: string;
  parentCategory: Category | null;
  childCategories: Category[];
}

export interface Organization {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  additionalPhoneNumber?: string;
  picture?: string;
  isActive: boolean;
  parentOrganization: Organization | null;
  childOrganizations: Organization[];
}

export type supplierLevel = 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE';

export interface Manufacturer {
  id: number;
  name: string;
  email?: string;
  phoneNumber?: string;
  order: number | null;
  level: supplierLevel | null;
  picture: string;
}

export interface Permission {
  action: string;
  subject: string;
  inverted: boolean;
  conditions: object | null;
}

export interface Role {
  id: number;
  name: string;
  permissions: Permission[];
}
export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  additionalPhoneNumber?: string;
  userUniqueIdentifier: string;
  verifyExpirationDate: string | null;
  isVip: boolean | null;
  role: Role;
  organization: Organization;
  lastLoginTime: string;
}

export interface RegisterEmail {
  organizationId: number;
  fullName: string;
  email: string;
  password: string;
  userUniqueIdentifier: string;
  phoneNumber: string;
}

export interface RegisterUniqueNumber {
  organizationId: number;
  userUniqueIdentifier: string;
}
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface Notification {
  id: number;
}

export interface UserSettingsItemType {
  text: string;
  icon?: string;
  onPress?: () => void;
}

export interface SideMenuItemType {
  text: string;
  icon: string;
  onPress?: () => void;
}

export type PaymentType = 'CARD' | 'CASH';

export interface OrderProduct {
  id: number;
  name: string;
  picture: string;
  price: number;
  marketPrice: number | null;
  weight: number;
  unit: string;
  quantity: number;
}

export interface AddressObj {
  id: number;
  street: string;
  type: AddressType;
  cityName: string;
  districtName?: string;
  label: string | null;
}
export interface CreateOrder {
  userId: string;
  address: AddressObj;
  paymentType: PaymentType;
  notes?: string;
  items: OrderProduct[];
  deliveryPlanId: number;
}

export interface City {
  id: number;
  name: string;
  districts: District[];
}

export interface District {
  id: number;
  name: string;
}

export type AddressType = 'USER_ADDRESS' | 'ORGANIZATION_ADDRESS';

export interface AddressBody {
  cityId: number;
  districtId?: number | null;
  street: string;
  type: AddressType;
  userId: string | null;
  organizationId: string | null;
  label: string | null;
}

export interface Address {
  id: number;
  street: string;
  label: string | null;
  type: AddressType;
  city: City;
  district: District | null;
  user: User | null;
  organization: Organization | null;
}

export type OrderStatus = 'PENDING' | 'DELIVERED' | 'CANCELED';

export type PaymentStatus = 'PAID' | 'UNPAID';

export interface Order {
  id: string;
  totalPrice: number;
  itemsTotalPrice: number;
  deliveryTotalPrice: number;
  paymentType: PaymentType;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  items: OrderProduct[];
  notes: string;
  user: User;
  address: AddressObj;
  orderNumber: string;
  deliveryDate: string;
  deliveredDate: string;
  canceledDate: string;
  paidDate: string;
  created_at: string;
}

export interface PaymentOption {
  text: string;
  value: PaymentType;
  icon: string;
}

export interface UserSavings {
  id: number;
  amountSaved: number;
  date: string;
  user: User;
  order: Order;
  orderId: string;
  created_at: string;
}

export interface Courier {
  id: number;
  name: string;
  phoneNumber: string | null;
  email: string | null;
  picture: string | null;
}

export interface DeliveryPlan {
  id: number;
  weightLimit: number;
  price: number;
  courier: Courier;
}

export type OfferEntityType = 'ITEM' | 'ORGANIZATION' | 'SUPPLIER' | 'COURIER';

export type OfferType = 'SPECIAL' | 'ACTION';

export type OfferStatus = 'ACTIVE' | 'CLOSED';

export interface Offer {
  id: number;
  picture: string;
  type: OfferType;
  status: OfferStatus;
  entityType: OfferEntityType;
  entityId: number;
  entity: Product | Organization | Manufacturer | null;
  subEntityId: number | null;
  subEntityType: OfferEntityType | null;
  subEntity: Product | Organization | Manufacturer | null;
  mainPaige: boolean;
  expirationDate: string;
}

export interface TrendingProduct {
  id: number;
  picture: string;
  name: string;
}

export type AppPlatform = 'ANDROID' | 'IOS';
export interface AppVersionType {
  id: number;
  platform: AppPlatform;
  minVersion: string;
  storeUrl: string;
  isMandatory: boolean;
}

export interface AppVersionBody {
  latest: AppVersionType | null;
  mandatory: AppVersionType | null;
}

export interface AppVersions {
  ios: AppVersionBody;
  android: AppVersionBody;
}

export interface ProductSearchFilters {
  manufacturer: Manufacturer | null;
  minPrice: number;
  maxPrice: number;
}

export interface PriceRangeResponse {
  minPrice: number;
  maxPrice: number;
}
