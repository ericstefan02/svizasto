import {useCallback, useMemo, useState} from 'react';
import {Address, CartProduct, DeliveryPlan} from '../interfaces';
import useCartStore from '../stores/useCartStore';
import courierServices from '../services/courierServices';
import {useFocusEffect} from '@react-navigation/native';

export const useDeliveryPlan = (deliveryAddress: Address | null) => {
  // Selektujemo samo proizvode, ali ćemo izračunati težinu iz njih
  const products = useCartStore(state => state.products);

  // Koristimo useMemo da izračunamo ukupnu težinu.
  // Ova vrednost će se promeniti samo kada se promeni količina ili težina proizvoda u korpi.
  const totalWeight = useMemo(() => {
    return products.reduce((sum, product: CartProduct) => {
      const baseWeight = product.brutoWeight ?? product.weight;
      // Ako je jedinica 'KG' i ako se računa osnovna težina (jer je bruto težina uvek u gramima), množimo sa 1000 da dobijemo grame.
      const weightInGrams =
        product.unit === 'KG' && baseWeight === product.weight
          ? baseWeight * 1000
          : baseWeight;

      return sum + weightInGrams * product.quantity;
    }, 0);
  }, [products]);

  const [deliveryPlan, setDeliveryPlan] = useState<DeliveryPlan | null>(null);
  const [averageDeliveryPlanPrice, setAverageDeliveryPlanPrice] =
    useState<number>(0);
  const [loadingDeliveryPlan, setLoadingDeliveryPlan] = useState(false);

  useFocusEffect(
    useCallback(() => {
      // Ako je težina 0, nema potrebe za API pozivom, resetuj stanje.
      if (totalWeight === 0) {
        setDeliveryPlan(null);
        setAverageDeliveryPlanPrice(0);
        setLoadingDeliveryPlan(false);
        return;
      }

      setLoadingDeliveryPlan(true);

      const getAveragePrice = async (weight: number) => {
        try {
          const averagePrice =
            await courierServices.getAverageDeliveryPriceForWeight(weight);
          setAverageDeliveryPlanPrice(averagePrice);
          setDeliveryPlan(null);
        } catch (err) {
          console.log('Error while fetching average price', err);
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
        setDeliveryPlan(null);
        setAverageDeliveryPlanPrice(0);
        setLoadingDeliveryPlan(false);
      };
      // Sada je zavisnost samo totalWeight, a ne ceo niz proizvoda.
    }, [deliveryAddress, totalWeight]),
  );

  return {deliveryPlan, loadingDeliveryPlan, averageDeliveryPlanPrice};
};
