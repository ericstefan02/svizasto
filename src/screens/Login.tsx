/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import Ionicon from 'react-native-vector-icons/Ionicons';

import BottomFixedButton from '../components/common/BottomFixedButton';
import {useState} from 'react';
import {Image, Pressable, ScrollView, Text, View} from 'react-native';
import Input from '../components/common/Input';
import {colors} from '../configs/colors.js';
import Button from '../components/common/Button';
import {useFormik} from 'formik';
import loginSchema, {LoginFormValues} from '../validation/loginSchema';
import {getFieldError} from '../utils/formHelpers';
import {useBackPressExit} from '../hooks/useBackPressExit';
import {useLogin} from '../hooks/useLogin';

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
      }
      console.log('Error while login', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <ScrollView className="px-4" contentContainerStyle={{flexGrow: 1}}>
        <View className="items-center justify-center grow max-w-[320px] mx-auto w-full gap-4">
          <Image
            source={require('../assets/img/foodAppLogo.png')}
            style={{width: 100, height: 100}}
            resizeMode="contain"
          />

          <Text className="text-3xl font-bold text-neutral-50">Uloguj se</Text>
          <Text className="font-medium text-neutral-50">
            Još uvek nemaš napravljen nalog...
          </Text>
          <Button
            text="Registruj se"
            type="text"
            onPress={() => {
              navigation.navigate('Register');
            }}
          />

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
            <Text className="text-error  font-medium">
              Korisnik sa ovim kredenicjalima nije pronađen
            </Text>
          )}
          <Button text="Zaboravio sam lozinku" type="text" />
          <View className="w-full h-px bg-secondary-500" />
          <Text className="font-medium text-neutral-50">
            Ili pregledaj aplikaciju kao gost
          </Text>
          <Pressable
            className="flex items-center justify-center border border-secondary-500 h-12 w-12 bg-primary-800 rounded-full"
            onPress={() => navigation.navigate('Home')}>
            <Ionicon
              name="log-in-outline"
              size={24}
              color={colors.secondary_500}
            />
          </Pressable>
        </View>
      </ScrollView>
      <BottomFixedButton
        isLoading={loading}
        onPress={() => formik.handleSubmit()}
        text="Uloguj se"
      />
    </SafeAreaView>
  );
};

export default Login;
