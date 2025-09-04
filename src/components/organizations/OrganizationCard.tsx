import {Image, StyleSheet, View} from 'react-native';
import {Organization} from '../../interfaces';
import CustomText from '../common/CustomText';

interface OrganizationCardProps {
  organization: Organization;
}

const OrganizationCard: React.FC<OrganizationCardProps> = ({organization}) => {
  return (
    <View className="rounded-lg bg-neutral-100 h-full px-10 items-center justify-center border border-suplementary-200 gap-4">
      <Image source={{uri: organization.picture}} style={styles.imageSyle} />
      <CustomText className="text-xl font-semibold text-suplementary-700">
        {organization.name}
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

export default OrganizationCard;
