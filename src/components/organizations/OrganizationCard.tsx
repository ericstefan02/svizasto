import {Image, ImageSourcePropType, StyleSheet, Text, View} from 'react-native';
import {Organization} from '../../interfaces';

interface OrganizationCardProps {
  organization: Organization;
}

const OrganizationCard: React.FC<OrganizationCardProps> = ({organization}) => {
  return (
    <View className="rounded-lg bg-primary-800 h-full px-10 items-center justify-center border border-secondary-500 gap-4">
      <Image
        source={organization.image as ImageSourcePropType}
        style={styles.imageSyle}
      />
      <Text className="text-2xl font-bold text-neutral-50">
        {organization.name}
      </Text>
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
