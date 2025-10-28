/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import Ionicon from 'react-native-vector-icons/Ionicons';

import {useState} from 'react';
import {Image, Pressable, ScrollView, View} from 'react-native';
import Input from '../components/common/Input';
import {colors} from '../configs/colors.js';
import Button from '../components/common/Button';
import {useFormik} from 'formik';
import loginSchema, {LoginFormValues} from '../validation/loginSchema';
import {getFieldError} from '../utils/formHelpers';
import {useBackPressExit} from '../hooks/useBackPressExit';
import {useLogin} from '../hooks/useLogin';
import CustomText from '../components/common/CustomText';
import Toast from 'react-native-toast-message';
import CustomKeyboardAvoidingView from '../components/common/CustomKeyboardAvoidingView';

const Login: React.FC = () => {
  useBackPressExit();

  const navigation = useCustomNavigation();

  const [loading, setLoading] = useState<boolean>(false);
  const [isPasswordHidden, setIsPasswordHidden] = useState<boolean>(true);

  const [showLoginError, setShowLoginError] = useState<boolean>(false);

  const formik = useFormik<LoginFormValues>({
    initialValues: {email: '', password: ''},
    validationSchema: loginSchema,
    onSubmit: values => loginFun(values),
  });

  const {login} = useLogin();

  const loginFun = async (values: LoginFormValues) => {
    if (loading) {
      return;
    }
    try {
      setLoading(true);
      await login(values.email, values.password);
      setShowLoginError(false);
      navigation.replace('Home');
    } catch (err: any) {
      if (err.response.status === 401) {
        setShowLoginError(true);
      } else if (err.response.status === 400) {
        Toast.show({
          type: 'error',
          text1: 'Greška',
          text2: 'Vaš nalog nije verifikovan. Molimo Vas konaktirajte podršku.',
        });
      }
      console.log('Error while login', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <CustomKeyboardAvoidingView>
        <ScrollView
          className="px-4"
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View className="items-center justify-center grow max-w-[320px] mx-auto w-full gap-6">
            <Image
              source={require('../assets/img/logoTextVertical.png')}
              style={{width: 200, height: 195}}
              resizeMode="contain"
            />

            <CustomText className="text-3xl leading-tight font-bold text-suplementary-700">
              Dobro došli nazad
            </CustomText>

            <CustomText className="font-medium text-suplementary-700 leading-tight">
              Ulogujte se u svoj nalog
            </CustomText>

            <Input
              value={formik.values.email}
              onChangeText={formik.handleChange('email')}
              onBlur={formik.handleBlur('email')}
              errorMessage={getFieldError(formik, 'email')}
              placeholder="Email"
            />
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
            {showLoginError && (
              <CustomText className="text-error leading-tight font-medium">
                Korisnik sa ovim kredenicjalima nije pronađen
              </CustomText>
            )}
            <Button
              text="Zaboravili ste lozinku?"
              type="text"
              onPress={() => {
                navigation.navigate('ForgotPassword');
              }}
            />
            <Button
              text="Ulogujte se"
              textSize="text-lg"
              rounded="rounded-md"
              paddingVertical="py-5"
              stretched={true}
              isLoading={loading}
              onPress={() => formik.handleSubmit()}
            />
            <View className="flex-row items-center">
              <CustomText className="text-suplementary-700 font-medium leading-tight">
                Nemate nalog?
              </CustomText>
              <Button
                text="Registrujte se!"
                type="text"
                onPress={() => {
                  navigation.navigate('Register');
                }}
              />
            </View>
            <View className="w-full h-px bg-suplementary-500" />
            <Pressable
              className="flex-row items-center gap-3 mb-8"
              onPress={() => navigation.navigate('Home')}>
              <CustomText className="font-medium text-suplementary-700">
                Ili pregledajte aplikaciju kao gost
              </CustomText>
              <Ionicon
                name="log-in-outline"
                size={24}
                color={colors.suplementary_500}
              />
            </Pressable>
          </View>
        </ScrollView>
      </CustomKeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
