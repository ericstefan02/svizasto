import {Pressable, StyleSheet, TextInput, View} from 'react-native';
import {TextInputProps} from 'react-native/Libraries/Components/TextInput/TextInput';
import {colors} from '../../configs/colors.js';
import {useState} from 'react';
import Ionicon from 'react-native-vector-icons/Ionicons';
import CustomText from './CustomText';

interface InputProps extends TextInputProps {
  holderClassName?: string;
  appendIcon?: string;
  appendIconPress?: () => void;
  errorMessage?: string;
}

const Input: React.FC<InputProps> = ({
  value,
  secureTextEntry = false,
  keyboardType = 'default',
  onChangeText = () => {},
  onBlur = () => {},
  onFocus = () => {},
  errorMessage = '',
  appendIcon = '',
  appendIconPress = () => {},
  placeholder = '',
  holderClassName = '',
  multiline = false,
  numberOfLines = 1,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur(e);
  };

  const returnBorderColor = () => {
    if (errorMessage) {
      return colors.error_rose;
    } else if (isFocused) {
      return colors.neutral_50;
    }
    return colors.secondary_500;
  };

  const inputStyles = StyleSheet.create({
    input: {
      fontFamily: 'Poppins',
      fontWeight: '500',
      fontSize: 16,
      color: colors.neutral_50,
      borderWidth: 1,
      borderRadius: 4,
      paddingVertical: 16,
      paddingLeft: 36,
      paddingRight: appendIcon ? 48 : 36,
      borderColor: returnBorderColor(),
    },
    rigthIcon: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: [{translateY: -14}],
    },
  });

  return (
    <View className={`w-full ${holderClassName}`}>
      <View className="w-full relative">
        <TextInput
          multiline={multiline}
          numberOfLines={numberOfLines}
          value={value}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          onChangeText={onChangeText}
          onBlur={handleBlur}
          onFocus={handleFocus}
          style={inputStyles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.neutral_400}
          cursorColor={colors.secondary_500}
        />
        {appendIcon && (
          <Pressable
            hitSlop={8}
            onPress={appendIconPress}
            style={inputStyles.rigthIcon}>
            <Ionicon color={colors.neutral_100} name={appendIcon} size={24} />
          </Pressable>
        )}
      </View>
      {errorMessage && (
        <CustomText className="text-error ml-2 mt-0.5 font-medium">
          {errorMessage}
        </CustomText>
      )}
    </View>
  );
};

export default Input;
