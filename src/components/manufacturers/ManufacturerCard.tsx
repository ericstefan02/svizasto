import {Image, StyleSheet, View} from 'react-native';
import {Manufacturer} from '../../interfaces';
import CustomText from '../common/CustomText';

interface ManufacturerCardProps {
  manufacturer: Manufacturer;
}

const ManufacturerCard: React.FC<ManufacturerCardProps> = ({manufacturer}) => {
  return (
    <View className="rounded-lg bg-neutral-100 border border-suplementary-200 h-full items-center justify-center gap-4 px-10">
      <Image source={{uri: manufacturer.picture}} style={styles.imageSyle} />
      <CustomText className="text-xl font-semibold text-suplementary-700">
        {manufacturer.name}
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  imageSyle: {
    width: '100%',
    height: 130,
    resizeMode: 'contain',
  },
});

export default ManufacturerCard;
