import {useEffect, useState} from 'react';
import {Address, CartProduct, DeliveryPlan} from '../interfaces';
import useCartStore from '../stores/useCartStore';
import courierServices from '../services/courierServices';

export const useDeliveryPlan = (deliveryAddress: Address | null) => {
  const products = useCartStore(state => state.products);

  const [deliveryPlan, setDeliveryPlan] = useState<DeliveryPlan | null>(null);
  const [loadingDeliveryPlan, setLoadingDeliveryPlan] = useState(false);

  //   FIXME: srediti za njesra kad nema

  useEffect(() => {
    if (!deliveryAddress) {
      setDeliveryPlan(null);
      return;
    }

    setLoadingDeliveryPlan(true);

    const handler = setTimeout(async () => {
      try {
        const totalWeight = products.reduce(
          (sum, product: CartProduct) =>
            sum + product.weight * product.quantity,
          0,
        );

        const response = await courierServices.getDeliveryPlanForOrder(
          totalWeight,
          deliveryAddress.city.id,
        );
        setDeliveryPlan({...response, price: +response.price});
      } catch (err) {
        console.log('Error while fetching suitable delivery plan', err);
      } finally {
        setLoadingDeliveryPlan(false);
      }
    }, 700);

    return () => {
      clearTimeout(handler);
    };
  }, [deliveryAddress, products]);

  return {deliveryPlan, loadingDeliveryPlan};
};
