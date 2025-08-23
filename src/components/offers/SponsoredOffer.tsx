import {View} from 'react-native';
import CustomText from '../common/CustomText';

interface SponsoredOfferProps {
  offer: number;
}

const SponsoredOffer: React.FC<SponsoredOfferProps> = ({offer}) => {
  return (
    <View className="border border-secondary-500 rounded-lg h-full items-center justify-center gap-4">
      <CustomText className="text-secondary-500 text-3xl font-bold">
        Ponuda platinum partnera
      </CustomText>
      <CustomText className="text-neutral-50 text-4xl font-bold">
        {offer}
      </CustomText>
    </View>
  );
};

export default SponsoredOffer;
