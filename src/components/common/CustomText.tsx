import React from 'react';
import {Text, TextProps} from 'react-native';

interface CustomTextProps extends TextProps {}

const CustomText: React.FC<CustomTextProps> = ({
  className,
  children,
  ...rest
}) => {
  const finalClassName = `font-poppins ${className || ''}`.trim();

  return (
    <Text className={finalClassName} {...rest}>
      {children}
    </Text>
  );
};

export default CustomText;
