import {useEffect, useState} from 'react';
import {Address, CartProduct, DeliveryPlan} from '../interfaces';
import useCartStore from '../stores/useCartStore';
import courierServices from '../services/courierServices';

export const useDeliveryPlan = (deliveryAddress: Address | null) => {
  const products = useCartStore(state => state.products);

  const [deliveryPlan, setDeliveryPlan] = useState<DeliveryPlan | null>(null);
  const [averageDeliveryPlanPrice, setAverageDeliveryPlanPrice] =
    useState<number>(0);
  const [loadingDeliveryPlan, setLoadingDeliveryPlan] = useState(false);

  useEffect(() => {
    setLoadingDeliveryPlan(true);

    const getAveragePrice = async (weight: number) => {
      try {
        const averagePrice =
          await courierServices.getAverageDeliveryPriceForWeight(weight);
        setAverageDeliveryPlanPrice(averagePrice);
        setDeliveryPlan(null);
      } catch (err) {
        console.log('Error while fetching average price');
        throw err;
      }
    };

    const getExactDeliveryPlan = async (weight: number) => {
      try {
        const response = await courierServices.getDeliveryPlanForOrder(
          weight,
          deliveryAddress!.city.id,
        );
        setDeliveryPlan({...response, price: +response.price});
        setAverageDeliveryPlanPrice(0);
      } catch (err) {
        console.log('Error while fetching exact delivery plan', err);
        throw err;
      }
    };

    const handler = setTimeout(async () => {
      try {
        const totalWeight = products.reduce(
          (sum, product: CartProduct) =>
            sum + product.weight * product.quantity,
          0,
        );
        if (deliveryAddress) {
          await getExactDeliveryPlan(totalWeight);
        } else {
          await getAveragePrice(totalWeight);
        }
      } catch (err) {
        console.log('Error in use delivery plan hook', err);
      } finally {
        setLoadingDeliveryPlan(false);
      }
    }, 700);

    return () => {
      clearTimeout(handler);
    };
  }, [deliveryAddress, products]);

  return {deliveryPlan, loadingDeliveryPlan, averageDeliveryPlanPrice};
};
