import {Pressable} from 'react-native';
import {UserSavings} from '../../interfaces';
import CustomText from '../common/CustomText';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import {formatDateEUtime} from '../../utils';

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
    <Pressable
      className={`${holderClassName} px-6 py-4 flex-row items-center justify-between rounded-md bg-primary-800`}
      onPress={() => {
        navigation.navigate('SingleUserOrder', {order: userSavings.order});
      }}>
      <CustomText className="text-lg text-secondary-500 font-bold">
        {formatDateEUtime(userSavings.created_at, false)}
      </CustomText>
      <CustomText className="text-secondary-500 font-bold text-xl">
        {Number(userSavings.amountSaved).toFixed(2)} RSD
      </CustomText>
    </Pressable>
  );
};

export default UserSavingsCard;
