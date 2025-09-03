import {ImageStyle, Pressable, StyleProp, TextStyle} from 'react-native';
import {colors} from '../../configs/colors.js';
import {User} from '../../interfaces';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import CustomText from '../common/CustomText';

interface UserPictureProps {
  user: User | null;
  size?: number;
  textColor?: string;
  disabled?: boolean;
}

const UserPicture: React.FC<UserPictureProps> = ({
  user = null,
  size = 32,
  textColor = colors.suplementary_100,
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
    if (!user?.fullName || user.fullName.trim().length === 0) {
      return 'G';
    }

    const nameParts = user.fullName
      .trim()
      .split(' ')
      .filter(part => part.length > 0);

    if (nameParts.length === 1) {
      return nameParts[0][0].toUpperCase();
    }

    return (nameParts[0][0] + nameParts[1][0]).toUpperCase();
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
      className="bg-suplementary-500 rounded-full border border-suplementary-700 items-center justify-center"
      style={wrapperStyle}>
      <CustomText className="leading-tight" style={textStyle}>
        {createInitials()}
      </CustomText>
    </Pressable>
  );
};

export default UserPicture;
