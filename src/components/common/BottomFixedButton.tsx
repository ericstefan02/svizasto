import {ActivityIndicator, Pressable, PressableProps, View} from 'react-native';
import {colors} from '../../configs/colors.js';
import CustomText from './CustomText';

interface BottomFixedButtonProps extends PressableProps {
  text?: string;
  isLoading?: boolean;
}

const BottomFixedButton: React.FC<BottomFixedButtonProps> = ({
  text = '',
  isLoading = false,
  disabled = false,
  onPress = () => {},
}) => {
  return (
    <View className="h-[72px] bg-primary-800 mt-auto w-full flex justify-center items-center">
      {isLoading ? (
        <ActivityIndicator size="large" color={colors.secondary_500} />
      ) : (
        <Pressable onPress={onPress} disabled={disabled}>
          <CustomText
            className={`font-bold text-lg  ${
              disabled ? 'text-secondary-500/70' : 'text-secondary-500'
            }`}>
            {text}
          </CustomText>
        </Pressable>
      )}
    </View>
  );
};

export default BottomFixedButton;
