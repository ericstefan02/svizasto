import {ImageStyle, Pressable, StyleProp, Text, TextStyle} from 'react-native';
import {colors} from '../../configs/colors';

interface UserPictureProps {
  userName?: string;
  size?: number;
  textColor?: string;
}

const UserPicture: React.FC<UserPictureProps> = ({
  userName = 'Gost',
  size = 32,
  textColor = colors.secondary_500,
}) => {
  const wrapperStyle: StyleProp<ImageStyle> = {
    height: size,
    width: size,
  };

  const textStyle: StyleProp<TextStyle> = {
    color: textColor,
    fontSize: size / 2 - 2,
  };

  const createInitials = () => {
    if (!userName.trim()) {
      return 'G';
    }

    const nameParts = userName
      .trim()
      .split(' ')
      .filter(part => part !== '');

    if (nameParts.length === 1) {
      return nameParts[0][0].toUpperCase();
    }

    return (nameParts[0][0] + nameParts[1][0]).toUpperCase();
  };

  return (
    <Pressable
      className="bg-primary-800 rounded-full border border-secondary-500 items-center justify-center"
      style={wrapperStyle}>
      <Text style={textStyle}>{createInitials()}</Text>
    </Pressable>
  );
};

export default UserPicture;
