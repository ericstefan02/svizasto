import {create} from 'zustand';
import type {Order} from '../interfaces';

interface OrderStore {
  orders: Order[];
  setInitialOrders: (orders: Order[]) => void;
  addOrders: (newOrders: Order[]) => void;
  updateOrder: (updatedOrder: Order) => void;
}

const useOrdersStore = create<OrderStore>(set => ({
  orders: [],
  setInitialOrders: orders => set({orders}),
  addOrders: newOrders =>
    set(state => ({
      orders: [...state.orders, ...newOrders],
    })),
  updateOrder: updatedOrder =>
    set(state => {
      const newOrders = state.orders.map(order =>
        order.id === updatedOrder.id ? updatedOrder : order,
      );
      return {orders: newOrders};
    }),
}));

export default useOrdersStore;
