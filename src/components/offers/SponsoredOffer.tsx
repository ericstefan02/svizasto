import {Text, View} from 'react-native';

interface SponsoredOfferProps {
  offer: number;
}

const SponsoredOffer: React.FC<SponsoredOfferProps> = ({offer}) => {
  return (
    <View className="border border-secondary-500 rounded-lg h-full items-center justify-center gap-4">
      <Text className="text-secondary-500 text-3xl font-bold">
        Ponuda platinum partnera
      </Text>
      <Text className="text-neutral-50 text-4xl font-bold">{offer}</Text>
    </View>
  );
};

export default SponsoredOffer;
