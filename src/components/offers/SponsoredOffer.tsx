import {Image, StyleSheet} from 'react-native';
import {Offer, OfferEntityType} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import {Pressable} from 'react-native-gesture-handler';

interface SponsoredOfferProps {
  offer: Offer;
}

const SponsoredOffer: React.FC<SponsoredOfferProps> = ({offer}) => {
  const navigation = useCustomNavigation();
  const handleOfferPressed = () => {
    // TODO: prosiriti ovo po potrebi
    const functionByType: Record<OfferEntityType, () => void> = {
      SUPPLIER: () => {
        navigation.navigate('ProductsSearch', {manufacturerId: offer.entityId});
      },
      ITEM: () => {},
      ORGANIZATION: () => {},
      COURIER: () => {},
    };
    functionByType[offer.entityType]();
  };

  return (
    <Pressable onPress={handleOfferPressed}>
      <Image source={{uri: offer.picture}} style={style.offerImage} />
    </Pressable>
  );
};

const style = StyleSheet.create({
  offerImage: {
    height: '100%',
    width: '100%',
    borderRadius: 12,
  },
});

export default SponsoredOffer;
