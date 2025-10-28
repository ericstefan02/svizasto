/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import {Image, ScrollView, View} from 'react-native';
import CustomText from '../components/common/CustomText';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import {useState} from 'react';
import {useFormik} from 'formik';
import userServices from '../services/userServices';
import {getFieldError} from '../utils/formHelpers';
import Toast from 'react-native-toast-message';
import resetPasswordSchema, {
  resetPasswordFormValues,
} from '../validation/resetPasswordSchema';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import {useCustomRoute} from '../hooks/useCustomRoute';
import CustomKeyboardAvoidingView from '../components/common/CustomKeyboardAvoidingView';

const ResetPassword: React.FC = () => {
  const navigation = useCustomNavigation();
  const route = useCustomRoute<'ResetPassword'>();

  const email = route.params?.email;
  const resetToken = route.params?.resetToken;

  const [loading, setLoading] = useState(false);
  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] = useState(true);
  const [showNotFoundError, setShowNotFoundError] = useState(false);

  const formik = useFormik<resetPasswordFormValues>({
    initialValues: {password: '', confirmPassword: ''},
    validationSchema: resetPasswordSchema,
    onSubmit: values => resetPassword(values),
  });

  const resetPassword = async (values: resetPasswordFormValues) => {
    try {
      setLoading(true);
      const {password} = values;
      await userServices.resetPassword(email, password, resetToken);
      Toast.show({
        text1: 'Uspeh',
        text2: 'Uspešno ste promenili lozinku, možete se ulogovati',
        type: 'success',
        visibilityTime: 5000,
      });
      formik.resetForm();
      setShowNotFoundError(false);
      navigation.navigate('Login');
    } catch (err: any) {
      console.log('Error while sending request for password reset', err);
      const {status} = err.response;
      if (status === 404) {
        setShowNotFoundError(true);
      } else {
        Toast.show({
          text1: 'Greška',
          text2:
            'Žao nam je, došlo je do greške prilikom promene lozinke, molimo Vas probajte ponovo kasnije',
          type: 'error',
          visibilityTime: 5000,
        });
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <CustomKeyboardAvoidingView>
        <ScrollView
          contentContainerStyle={{flexGrow: 1}}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View className="gap-6 items-center justify-center pb-4 grow max-w-[320px] mx-auto w-full">
            <Image
              source={require('../assets/img/logoTextVertical.png')}
              style={{width: 200, height: 195}}
              resizeMode="contain"
            />
            <CustomText className="text-3xl text-center leading-tight font-bold text-suplementary-700">
              Promena lozinke
            </CustomText>

            <CustomText className="font-medium text-suplementary-700 leading-tight">
              Unesite novu lozinku
            </CustomText>
            <Input
              value={formik.values.password}
              onChangeText={formik.handleChange('password')}
              onBlur={formik.handleBlur('password')}
              errorMessage={getFieldError(formik, 'password')}
              placeholder="Lozinka"
              secureTextEntry={isPasswordHidden}
              appendIcon={isPasswordHidden ? 'eye-off' : 'eye'}
              appendIconPress={() => setIsPasswordHidden(!isPasswordHidden)}
            />
            <Input
              value={formik.values.confirmPassword}
              onChangeText={formik.handleChange('confirmPassword')}
              onBlur={formik.handleBlur('confirmPassword')}
              errorMessage={getFieldError(formik, 'confirmPassword')}
              placeholder="Potvrdi lozinku"
              secureTextEntry={isConfirmPasswordHidden}
              appendIcon={isConfirmPasswordHidden ? 'eye-off' : 'eye'}
              appendIconPress={() =>
                setIsConfirmPasswordHidden(!isConfirmPasswordHidden)
              }
            />
            {showNotFoundError && (
              <CustomText className="text-error leading-tight font-medium">
                Žao nam je, korisnik za promenu lozinke nije pronađen
              </CustomText>
            )}
            <Button
              text="Promeni lozinku"
              textSize="text-lg"
              rounded="rounded-md"
              paddingVertical="py-5"
              stretched={true}
              isLoading={loading}
              onPress={() => formik.handleSubmit()}
            />
          </View>
        </ScrollView>
      </CustomKeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ResetPassword;
