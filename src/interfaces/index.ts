export interface BottomNavigationTab {
  text: string;
  screen: string;
  icon: string;
}

type nutriScoreType = 'A' | 'B' | 'C' | 'D' | 'E';

export interface Product {
  id: number;
  name: string;
  price: number;
  marketPrice: number | null;
  weight: number;
  unit: string;
  nutriScore: nutriScoreType | null;
  info: string;
  picture: string;
  category: Category;
  supplier: Manufacturer;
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
  role: Role;
  organization: Organization;
  lastLoginTime: string;
}

export interface RegisterEmail {
  organizationId: number;
  fullName: string;
  email: string;
  password: string;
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
export interface CreateOrder {
  userId: string;
  userAddressId: number;
  paymentType: PaymentType;
  notes?: string;
  items: OrderProduct[];
}

export type orderStatus = 'PENDING' | 'PAID' | 'CANCELED';

export interface UserAddress {
  id: number;
  city: {
    id: number;
    name: string;
  };
  district: {
    id: number;
    name: string;
  };
  address: string;
  label: string | null;
}

export interface Order {
  id: number;
  totalPrice: number;
  itemsTotalPrice: number;
  deliveryTotalPrice: number;
  paymentType: PaymentType;
  status: orderStatus;
  items: OrderProduct[];
  notes: string;
  user: User;
  userAddress: UserAddress;
  orderNumber: string;
  deliveryDate: string;
  deliveredDate: string;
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
}
