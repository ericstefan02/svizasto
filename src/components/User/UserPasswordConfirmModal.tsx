import {useState} from 'react';
import CustomModal from '../common/CustomModal';
import Input from '../common/Input';
import Button from '../common/Button';
import passwordConfirmSchema, {
  passwordConfirmFormValues,
} from '../../validation/passwordConfirmScheme';
import {useFormik} from 'formik';
import {getFieldError} from '../../utils/formHelpers';
import {View} from 'react-native';
import CustomText from '../common/CustomText';

interface UserPasswordConfirmModalProps {
  isVisible: boolean;
  loading: boolean;
  error: string;
  onClose: () => void;
  onConfirm: (password: string) => void;
}

const UserPasswordConfirmModal: React.FC<UserPasswordConfirmModalProps> = ({
  isVisible,
  loading,
  error,
  onClose,
  onConfirm,
}) => {
  const formik = useFormik<passwordConfirmFormValues>({
    initialValues: {password: ''},
    validationSchema: passwordConfirmSchema,
    onSubmit: values => {
      onConfirm(values.password);
    },
  });

  const [isPasswordHidden, setIsPasswordHidden] = useState<boolean>(true);

  return (
    <CustomModal
      title="Potvrdite lozinkom"
      centeredContent={true}
      isVisible={isVisible}
      onClose={onClose}>
      <View className="w-full gap-6">
        <Input
          value={formik.values.password}
          onChangeText={formik.handleChange('password')}
          onBlur={formik.handleBlur('password')}
          errorMessage={getFieldError(formik, 'password')}
          placeholder="Unesite vašu lozinku"
          secureTextEntry={isPasswordHidden}
          appendIcon={isPasswordHidden ? 'eye-off' : 'eye'}
          appendIconPress={() => setIsPasswordHidden(!isPasswordHidden)}
        />
        {!!error && (
          <CustomText className="text-error leading-tight font-medium">
            {error}
          </CustomText>
        )}

        <Button
          text="Deaktiviraj nalog"
          textSize="text-lg"
          rounded="rounded-md"
          paddingVertical="py-5"
          stretched={true}
          isLoading={loading}
          onPress={() => formik.handleSubmit()}
        />
      </View>
    </CustomModal>
  );
};

export default UserPasswordConfirmModal;
