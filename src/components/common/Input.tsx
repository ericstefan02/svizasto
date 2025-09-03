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
  radius?: number;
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
  radius = 4,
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
      return colors.suplementary_500;
    }
    return colors.suplementary_400;
  };

  const inputStyles = StyleSheet.create({
    input: {
      fontFamily: 'Poppins',
      fontWeight: '500',
      fontSize: 16,
      color: colors.suplementary_700,
      borderWidth: 1,
      borderRadius: radius,
      paddingVertical: 14,
      paddingLeft: 24,
      paddingRight: appendIcon ? 38 : 24,
      borderColor: returnBorderColor(),
      backgroundColor: colors.suplementary_100,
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
          placeholderTextColor={colors.suplementary_500}
          cursorColor={colors.suplementary_800}
        />
        {appendIcon && (
          <Pressable
            hitSlop={8}
            onPress={appendIconPress}
            style={inputStyles.rigthIcon}>
            <Ionicon
              color={colors.suplementary_500}
              name={appendIcon}
              size={24}
            />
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
