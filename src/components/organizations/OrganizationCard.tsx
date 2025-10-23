import {Image, StyleSheet, View} from 'react-native';
import {Organization} from '../../interfaces';
import CustomText from '../common/CustomText';
import {GlobalStyles} from '../../assets/style/GlobalStyles';

interface OrganizationCardProps {
  organization: Organization;
}

const OrganizationCard: React.FC<OrganizationCardProps> = ({organization}) => {
  return (
    <View
      className="rounded-lg bg-neutral-50 h-full px-10 items-center justify-center gap-4"
      style={GlobalStyles.productCardHolder}>
      <Image source={{uri: organization.picture}} style={styles.imageSyle} />
      <CustomText className="text-xl font-semibold text-suplementary-700 text-center">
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
