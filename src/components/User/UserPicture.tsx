import {ImageStyle, Pressable, StyleProp, Text, TextStyle} from 'react-native';
import {colors} from '../../configs/colors.js';
import {User} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

interface UserPictureProps {
  user: User | null;
  size?: number;
  textColor?: string;
  disabled?: boolean;
}

const UserPicture: React.FC<UserPictureProps> = ({
  user = null,
  size = 32,
  textColor = colors.secondary_500,
  disabled = false,
}) => {
  const navigation = useCustomNavigation();

  const wrapperStyle: StyleProp<ImageStyle> = {
    height: size,
    width: size,
  };

  const textStyle: StyleProp<TextStyle> = {
    color: textColor,
    fontSize: size / 2 - 2,
  };

  const createInitials = () => {
    const nameParts =
      user?.fullName
        .trim()
        .split(' ')
        .filter(part => part.length > 0) || [];

    if (nameParts.length === 0) {
      return 'G';
    }

    if (nameParts.length === 1) {
      return nameParts[0][0].toUpperCase();
    }

    return (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase();
  };

  const handlePicturePressed = () => {
    if (disabled) {
      return;
    }
    if (user) {
      navigation.navigate('UserProfile');
    } else {
      navigation.navigate('Login');
    }
  };

  return (
    <Pressable
      onPress={handlePicturePressed}
      className="bg-primary-800 rounded-full border border-secondary-500 items-center justify-center"
      style={wrapperStyle}>
      <Text style={textStyle}>{createInitials()}</Text>
    </Pressable>
  );
};

export default UserPicture;
