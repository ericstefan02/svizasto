import {Image, StyleSheet, View} from 'react-native';
import {Manufacturer} from '../../interfaces';
import CustomText from '../common/CustomText';

interface ManufacturerCardProps {
  manufacturer: Manufacturer;
}

const ManufacturerCard: React.FC<ManufacturerCardProps> = ({manufacturer}) => {
  return (
    <View className="rounded-lg bg-primary-800 border border-secondary-500 h-full items-center justify-center gap-4 px-10">
      <Image source={{uri: manufacturer.picture}} style={styles.imageSyle} />
      <CustomText className="font-bold text-2xl text-neutral-50">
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
