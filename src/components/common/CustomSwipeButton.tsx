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
    return <ActivityIndicator size={64} color={colors.suplementary_500} />;
  }
  return (
    <SwipeButton
      onSwipeSuccess={onSwipeSuccess}
      railBackgroundColor={colors.suplementary_500}
      railFillBackgroundColor={colors.suplementary_700}
      railFillBorderColor={colors.suplementary_700}
      railBorderColor={colors.suplementary_500}
      thumbIconBackgroundColor={colors.suplementary_800}
      thumbIconBorderColor={colors.suplementary_800}
      titleMaxFontScale={1}
      titleColor={colors.neutral_50}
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
