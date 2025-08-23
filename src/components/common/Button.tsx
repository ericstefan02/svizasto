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
}

const Button: React.FC<ButtonProps> = ({
  type = 'filled',
  text = '',
  textColor = 'text-secondary-500',
  isLoading = false,
  disabled = false,
  stretched = false,
  onPress = () => {},
}) => {
  const classSyles = {
    filled: {
      View: 'bg-primary-800 rounded-full',
      Text: 'text-secondary-500',
    },
    outlined: {
      View: 'bg-transparent rounded-full border-[1.5px] border-secondary-500',
      Text: 'text-secondary-500',
    },
    text: {
      View: '',
      Text: textColor,
    },
  };

  return (
    <View>
      {isLoading ? (
        <View className="py-2">
          <ActivityIndicator
            className="min-w-[72px]"
            size={'small'}
            color={colors.secondary_500}
          />
        </View>
      ) : (
        <Pressable
          onPress={onPress}
          className={`px-4 py-2.5 items-center justify-center ${
            classSyles[type].View
          } ${stretched ? 'min-w-full' : 'min-w-[72px]'} ${
            disabled ? 'opacity-50' : ''
          }`}
          disabled={disabled}>
          <CustomText
            className={`font-bold leading-tight ${classSyles[type].Text}`}>
            {text}
          </CustomText>
        </Pressable>
      )}
    </View>
  );
};

export default Button;
