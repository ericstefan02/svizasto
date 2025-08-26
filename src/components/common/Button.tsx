import {ActivityIndicator, Pressable, PressableProps, View} from 'react-native';
import {colors} from '../../configs/colors.js';
import CustomText from './CustomText';

type ButtonType = 'filled' | 'outlined' | 'text';

interface ButtonProps extends PressableProps {
  type?: ButtonType;
  text?: string;
  isLoading?: boolean;
  textColor?: string;
  stretched?: boolean;
  rounded?: string;
  textSize?: string;
  paddingVertical?: string;
}

const Button: React.FC<ButtonProps> = ({
  type = 'filled',
  text = '',
  textColor = 'text-secondary-500',
  isLoading = false,
  disabled = false,
  stretched = false,
  rounded = 'rounded-full',
  textSize = 'text-base',
  paddingVertical = 'py-2.5',
  onPress = () => {},
}) => {
  const classSyles = {
    filled: {
      View: `bg-primary-800 ${rounded}`,
      Text: `text-secondary-500 ${textSize}`,
    },
    outlined: {
      View: `bg-transparent ${rounded} border-[1.5px] border-secondary-500`,
      Text: `text-secondary-500 ${textSize}`,
    },
    text: {
      View: '',
      Text: textColor,
    },
  };

  return (
    <View>
      <Pressable
        onPress={onPress}
        className={`px-4 ${
          type !== 'text' && paddingVertical
        }  items-center justify-center ${classSyles[type].View} ${
          stretched ? 'min-w-full' : 'min-w-[72px]'
        } ${disabled ? 'opacity-50' : ''}`}
        disabled={disabled}>
        {isLoading ? (
          <ActivityIndicator color={colors.secondary_500} />
        ) : (
          <CustomText
            className={`font-bold leading-tight ${classSyles[type].Text}`}>
            {text}
          </CustomText>
        )}
      </Pressable>
    </View>
  );
};

export default Button;
