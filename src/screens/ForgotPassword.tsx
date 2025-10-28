/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {Image, ScrollView, View} from 'react-native';
import CustomText from '../components/common/CustomText';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import {useState} from 'react';
import {useFormik} from 'formik';
import forgotPasswordInitSchema, {
  ForgotInitFormValues,
} from '../validation/forgotPasswordInitSchema';
import userServices from '../services/userServices';
import {getFieldError} from '../utils/formHelpers';
import Toast from 'react-native-toast-message';
import CustomKeyboardAvoidingView from '../components/common/CustomKeyboardAvoidingView';

const ForgotPassword: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [showNotFoundError, setShowNotFoundError] = useState(false);

  const formik = useFormik<ForgotInitFormValues>({
    initialValues: {email: ''},
    validationSchema: forgotPasswordInitSchema,
    onSubmit: values => sendResetRequest(values),
  });

  const sendResetRequest = async (values: ForgotInitFormValues) => {
    try {
      setLoading(true);
      const {email} = values;
      await userServices.sendResetPasswordRequest(email);
      Toast.show({
        text1: 'Uspeh',
        text2:
          'Uspešno ste poslali zahtev za promenu lozinke. Molimo Vas da proverite Vaš mejl kako biste završili proces promene lozinke',
        type: 'success',
        visibilityTime: 7000,
      });
      formik.resetForm();
      setShowNotFoundError(false);
    } catch (err: any) {
      console.log('Error while sending request for password reset', err);
      const {status} = err.response;
      if (status === 404) {
        setShowNotFoundError(true);
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar screenName="Zahtev za promenu lozinke" />
      <CustomKeyboardAvoidingView>
        <ScrollView
          className="bg-neutral-50 rounded-t-3xl"
          contentContainerStyle={{flexGrow: 1}}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          <View className="gap-6 items-center justify-center pt-6 pb-4 grow max-w-[320px] mx-auto w-full">
            <Image
              source={require('../assets/img/logoTextVertical.png')}
              style={{width: 200, height: 195}}
              resizeMode="contain"
            />
            <CustomText className="text-3xl text-center leading-tight font-bold text-suplementary-700">
              Zaboravili ste lozinku?
            </CustomText>

            <CustomText className="font-medium text-suplementary-700 leading-tight">
              Pošalji zahtev za promenu lozinke
            </CustomText>
            <Input
              value={formik.values.email}
              onChangeText={formik.handleChange('email')}
              onBlur={formik.handleBlur('email')}
              errorMessage={getFieldError(formik, 'email')}
              placeholder="Email"
            />
            {showNotFoundError && (
              <CustomText className="text-error leading-tight font-medium">
                Žao nam je, korisnik sa ovim email-om nije pronađen
              </CustomText>
            )}
            <Button
              text="Posalji zahtev"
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

export default ForgotPassword;
