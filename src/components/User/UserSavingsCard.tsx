import {Pressable, View} from 'react-native';
import {UserSavings} from '../../interfaces';
import CustomText from '../common/CustomText';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';

interface UserSavingsProps {
  userSavings: UserSavings;
  holderClassName?: string;
}

const UserSavingsCard: React.FC<UserSavingsProps> = ({
  userSavings,
  holderClassName = '',
}) => {
  const navigation = useCustomNavigation();
  return (
    <Pressable className={`${holderClassName}`}>
      <CustomText>{userSavings.amountSaved}</CustomText>
    </Pressable>
  );
};

export default UserSavingsCard;
