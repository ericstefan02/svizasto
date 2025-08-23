import {Pressable, View} from 'react-native';
import {colors} from '../../configs/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomText from './CustomText';

interface ToastProps {
  text1: string;
  text2: string;
  type: 'success' | 'error' | 'info';
  hide: () => void;
}

const CustomToast: React.FC<ToastProps> = ({text1, text2, type, hide}) => (
  <View
    className={`px-4 pt-4 pb-6 mt-2 w-full max-w-[384px] rounded-lg ${stateClasses[type]}`}>
    <View className="flex flex-row items-center justify-between">
      <CustomText className="text-[14px] text-neutral-50">{text1}</CustomText>
      <View className="flex flex-row items-center ">
        <View className="bg-neutral-200/30 w-px self-stretch mr-2" />
        <Pressable onPress={hide}>
          <Ionicons name="close-outline" size={24} color={colors.neutral_50} />
        </Pressable>
      </View>
    </View>
    <CustomText className="text-[14px] text-neutral-50 font-medium mt-2">
      {text2}
    </CustomText>
  </View>
);

const stateClasses = {
  error: 'bg-error',
  success: 'bg-success',
  info: 'bg-neutral-500',
};

const toastConfig = {
  success: (props: ToastProps) => <CustomToast {...props} type="success" />,
  error: (props: ToastProps) => <CustomToast {...props} type="error" />,
  info: (props: ToastProps) => <CustomToast {...props} type="info" />,
};

export default toastConfig;
