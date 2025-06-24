import {ImageSourcePropType} from 'react-native';

export type Label = 'PLATINUM' | 'GOLD' | 'SILVER' | 'BRONZE';

export interface BottomNavigationTab {
  text: string;
  screen: string;
  icon: string;
}

export interface Product {
  name: string;
  price: number;
  manufacturer: string;
  url: string;
  description: string;
  unit: string;
  label: Label | null;
}

export interface CartProduct extends Product {
  quantity: number;
}

export interface Category {
  name: string;
  icon: string;
}

export interface Organization {
  name: string;
  email?: string;
  image?: string | ImageSourcePropType;
}

export interface Manufacturer {
  name: string;
  image: string;
}
