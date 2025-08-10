import SwipeButton from 'rn-swipe-button';
import {colors} from '../../configs/colors';
import {ActivityIndicator, StyleSheet} from 'react-native';

interface CustomSwipeButtonProps {
  onSwipeSuccess: () => void;
  title: string;
  loading: boolean;
}

const CustomSwipeButton: React.FC<CustomSwipeButtonProps> = ({
  onSwipeSuccess,
  title,
  loading,
}) => {
  if (loading) {
    return <ActivityIndicator size={64} color={colors.secondary_500} />;
  }
  return (
    <SwipeButton
      onSwipeSuccess={onSwipeSuccess}
      railBackgroundColor={colors.secondary_500}
      railFillBackgroundColor={colors.secondary_600}
      railFillBorderColor={colors.secondary_700}
      thumbIconBackgroundColor={colors.primary_700}
      thumbIconBorderColor={colors.primary_700}
      titleColor={colors.neutral_950}
      titleFontSize={18}
      titleStyles={styles.title}
      title={title}
      shouldResetAfterSuccess={true}
    />
  );
};

export default CustomSwipeButton;

const styles = StyleSheet.create({
  title: {
    fontWeight: '700',
  },
});
