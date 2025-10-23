import {Pressable} from 'react-native';
import {UserSavings} from '../../interfaces';
import CustomText from '../common/CustomText';
import {useCustomNavigation} from '../../hooks/useCustomNavigation';
import {formatDateEUtime, formatPriceRSD} from '../../utils';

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
      className={`${holderClassName} px-6 py-4 flex-row items-center justify-between rounded-md bg-neutral-100 border border-suplementary-200`}
      onPress={() => {
        navigation.navigate('SingleUserOrder', {order: userSavings.order});
      }}>
      <CustomText className="text-lg text-suplementary-500 font-medium">
        {formatDateEUtime(userSavings.created_at, false)}
      </CustomText>
      <CustomText className="text-suplementary-500 font-semibold text-lg">
        {formatPriceRSD(userSavings.amountSaved)}
      </CustomText>
    </Pressable>
  );
};

export default UserSavingsCard;
