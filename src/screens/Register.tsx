/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import {useCustomNavigation} from '../hooks/useCustomNavigation';
import Ionicon from 'react-native-vector-icons/Ionicons';

import {useMemo, useRef, useState} from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Switch,
  View,
} from 'react-native';
import Input from '../components/common/Input';
import {colors} from '../configs/colors.js';
import Button from '../components/common/Button';
import {Organization, RegisterEmail, RegisterUniqueNumber} from '../interfaces';
import {useFormik} from 'formik';
import registerSchema, {RegisterFormValues} from '../validation/registerSchema';
import {getFieldError} from '../utils/formHelpers';

import userServices from '../services/userServices';
import Toast from 'react-native-toast-message';
import useOrganizationsStore from '../stores/useOrganizationsStore';
import CustomSelectModal from '../components/common/CustomSelectModal';
import CustomText from '../components/common/CustomText';
import {useLogin} from '../hooks/useLogin';
import CustomKeyboardAvoidingView from '../components/common/CustomKeyboardAvoidingView';

const SENIOR_ORGANIZATION_NAME = 'Udruženje penzionerski servis';
const INDEPENDENT_POLICE_UNION_NAME = 'Независни синдикат полиције';

const Register: React.FC = () => {
  const navigation = useCustomNavigation();
  const {login} = useLogin();

  const [loading, setLoading] = useState<boolean>(false);
  const selectComponentRef = useRef<any>(null);

  const [isPasswordHidden, setIsPasswordHidden] = useState<boolean>(true);
  const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] =
    useState<boolean>(true);
  const [readPrivacyPolicy, setReadPrivacyPolicy] = useState<boolean>(false);

  const organizations = useOrganizationsStore(state => state.organizations);

  const formik = useFormik<RegisterFormValues>({
    initialValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      organization: null as any,
      childOrganization: null as any,
      userUniqueIdentifier: '',
      phoneNumber: '',
    },
    validationSchema: registerSchema,
    onSubmit: values => register(values),
  });

  const organizationState = useMemo(() => {
    if (!formik.values.organization) {
      return 'NOT_SELECTED';
    } else if (
      (formik.values.organization as any).name.toLowerCase().trim() ===
      SENIOR_ORGANIZATION_NAME.toLowerCase().trim()
    ) {
      return 'SENIOR';
    } else {
      return 'OTHER';
    }
  }, [formik.values.organization]);

  const resetRegisterForm = () => {
    formik.resetForm();
    selectComponentRef.current?.reset();
    setReadPrivacyPolicy(false);
  };

  const uniqueIdentifierPlaceholder = useMemo(() => {
    if (organizationState === 'SENIOR') {
      return 'Registarski broj';
    } else if (organizationState === 'OTHER') {
      return 'JMBG';
    } else {
      return 'Jedinstveni broj';
    }
  }, [organizationState]);

  const loginAfterRegister = async (email: string, password: string) => {
    try {
      await login(email, password);
      navigation.replace('Home');
      Toast.show({
        type: 'success',
        visibilityTime: 4000,
        text1: 'Uspeh',
        text2:
          'Uspešno ste registrovani i ulogovani! Možete odmah početi sa uštedom!',
      });
    } catch (err) {
      console.log('Error while login after register', err);
      Toast.show({
        type: 'error',
        visibilityTime: 4000,
        text1: 'Greška',
        text2:
          'Žao nam je, došlo je do greške prilikom automatskog prijavljivanja, molimo Vas pokušajte ručno da se prijavite',
      });
      throw new Error('Login failed');
    }
  };

  const handleSuccessfulRegister = async (
    organization: Organization,
    email: string,
    password: string,
  ) => {
    if (
      organization.name.toUpperCase().trim() !==
      INDEPENDENT_POLICE_UNION_NAME.toUpperCase().trim()
    ) {
      showRegisterSuccessToast();
    } else {
      try {
        await loginAfterRegister(email, password);
      } catch (err) {
        throw err;
      }
    }
  };

  const registerSeniors = async (values: RegisterFormValues) => {
    const {organization, userUniqueIdentifier, childOrganization} = values;
    const body: RegisterUniqueNumber = {
      organizationId:
        (childOrganization as any)?.id || (organization as any).id,
      userUniqueIdentifier: userUniqueIdentifier!,
    };
    // TODO: ovo ostaje samo kao opcija, nece se se koristiti trenutno
    await userServices.registerWithUniqueNumber(body);
  };

  const registerOthers = async (values: RegisterFormValues) => {
    // TODO: za sada ce i register others koristiti unique identifier (JMBG)
    const {
      childOrganization,
      organization,
      fullName,
      email,
      password,
      phoneNumber,
      userUniqueIdentifier,
    } = values;
    const body: RegisterEmail = {
      fullName: fullName!,
      email: email!,
      userUniqueIdentifier: userUniqueIdentifier!,
      password: password!,
      phoneNumber: phoneNumber!,
      organizationId:
        (childOrganization as any)?.id || (organization as any).id,
    };
    try {
      await userServices.registerWithEmail(body);
      await handleSuccessfulRegister(organization as any, email!, password!);
    } catch (err: any) {
      const message = err.response?.data?.message;
      if (
        message ===
        'Membership for this user is not approved. Please contact support.'
      ) {
        Toast.show({
          type: 'error',
          visibilityTime: 6000,
          text1: 'Greška',
          text2:
            'Korisnik sa ovim jedinstvenim identifikatorom još uvek nije odobren. Molimo Vas da kontaktirate podršku ukoliko imate dodatnih pitanja.',
        });
        throw new Error('User not approved');
      }
      throw err;
    }
  };

  const showRegisterSuccessToast = () => {
    Toast.show({
      type: 'success',
      visibilityTime: 6000,
      text1: 'Uspeh',
      text2:
        'Hvala na registraciji! Vaš zahtev je uspešno poslat. Obavestićemo vas putem e-maila čim vaša organizacija odobri vaš nalog.',
    });
  };

  const register = async (values: RegisterFormValues) => {
    try {
      setLoading(true);
      if (organizationState === 'SENIOR') {
        await registerSeniors(values);
      } else {
        await registerOthers(values);
      }
      resetRegisterForm();
    } catch (err: any) {
      console.log('Error while attempting registration', err);
      if (err instanceof Error && err.message === 'User not approved') {
        return;
      }
      if (err instanceof Error && err.message === 'Login failed') {
        return;
      }
      const message = err.response?.data?.message;
      if (message.startsWith('User with unique identifier')) {
        Toast.show({
          type: 'error',
          visibilityTime: 6000,
          text1: 'Greška',
          text2:
            'Korisnik sa ovim jedinstvenim identifikatorom već postoji. Molimo Vas pokušajte ponovo sa drugim jedinstvenim identifikatorom.',
        });
        return;
      }
      Toast.show({
        type: 'error',
        visibilityTime: 4000,
        text1: 'Greška',
        text2:
          'Žao nam je, došlo je do greške prilikom registracije, molimo Vas pokušajte ponovo kasnije',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <CustomKeyboardAvoidingView>
        <ScrollView
          className="px-4 py-4"
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">
          <View className="items-center justify-center grow max-w-[320px] mx-auto w-full gap-6">
            <Image
              source={require('../assets/img/logoTextVertical.png')}
              style={{width: 200, height: 195}}
              resizeMode="contain"
            />

            <CustomText className="text-3xl font-bold leading-tight text-suplementary-700">
              Registruj se
            </CustomText>
            <CustomText className="font-medium text-suplementary-700 leading-tight">
              Kreiraj nalog i počni sa uštedom
            </CustomText>
            <CustomSelectModal
              selectText="Izaberite organizaciju"
              items={organizations}
              itemText={(item: any) => item.name}
              onSelect={item => {
                formik.setFieldValue('organization', item);
                formik.setFieldError('organization', '');
              }}
              onClear={() => {
                formik.setFieldValue('organization', null);
              }}
              selectedValue={formik.values.organization}
              errorMessage={getFieldError(formik, 'organization')}
              modalTitle="Organizacije"
            />
            {organizationState !== 'NOT_SELECTED' && (
              <>
                <Input
                  value={formik.values.userUniqueIdentifier}
                  onChangeText={formik.handleChange('userUniqueIdentifier')}
                  onBlur={formik.handleBlur('userUniqueIdentifier')}
                  errorMessage={getFieldError(formik, 'userUniqueIdentifier')}
                  placeholder={uniqueIdentifierPlaceholder}
                />

                {organizationState === 'OTHER' && (
                  <>
                    {!!(formik.values.organization as any).childOrganizations
                      ?.length && (
                      <CustomSelectModal
                        selectText="Izaberite jedinicu"
                        items={
                          (formik.values.organization as any).childOrganizations
                        }
                        itemText={(item: any) => item.name}
                        onSelect={item => {
                          formik.setFieldValue('childOrganization', item);
                          formik.setFieldError('childOrganization', '');
                        }}
                        onClear={() => {
                          formik.setFieldValue('childOrganization', null);
                        }}
                        selectedValue={formik.values.childOrganization}
                        errorMessage={getFieldError(
                          formik,
                          'childOrganization',
                        )}
                        modalTitle="Jedinice"
                      />
                    )}
                    <Input
                      value={formik.values.fullName}
                      onChangeText={formik.handleChange('fullName')}
                      onBlur={formik.handleBlur('fullName')}
                      errorMessage={getFieldError(formik, 'fullName')}
                      placeholder="Ime i prezime"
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
                      appendIconPress={() =>
                        setIsPasswordHidden(!isPasswordHidden)
                      }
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
                    <Input
                      value={formik.values.phoneNumber}
                      onChangeText={formik.handleChange('phoneNumber')}
                      onBlur={formik.handleBlur('phoneNumber')}
                      errorMessage={getFieldError(formik, 'phoneNumber')}
                      placeholder="Broj telefona"
                    />
                  </>
                )}
              </>
            )}
            <View className="w-full flex-row items-start gap-2">
              <Switch
                style={
                  Platform.OS === 'ios'
                    ? {
                        transform: [{scaleX: 0.7}, {scaleY: 0.7}],
                      }
                    : {}
                }
                trackColor={{
                  false: colors.suplementary_200,
                  true: colors.suplementary_600,
                }}
                thumbColor={colors.suplementary_500}
                value={readPrivacyPolicy}
                onValueChange={() => setReadPrivacyPolicy(!readPrivacyPolicy)}
              />
              <CustomText className="text-suplementary-700 text-sm flex-1 font-medium">
                Pročitao/la sam i razumem{' '}
                <CustomText
                  className="text-suplementary-500"
                  onPress={() => {
                    navigation.navigate('TermsOfUse');
                  }}>
                  Uslove korišćenja
                </CustomText>{' '}
                i{' '}
                <CustomText
                  className="text-suplementary-500"
                  onPress={() => {
                    navigation.navigate('PrivacyPolicy');
                  }}>
                  Politiku privatnosti
                </CustomText>{' '}
                , i slažem se da se moji podaci o ličnosti obrađuju u skladu sa
                njima.
              </CustomText>
            </View>
            <Button
              text="Registrujte se"
              disabled={!readPrivacyPolicy}
              textSize="text-lg"
              rounded="rounded-md"
              paddingVertical="py-5"
              stretched={true}
              isLoading={loading}
              onPress={() => formik.handleSubmit()}
            />
            <View className="flex-row items-center">
              <CustomText className="text-suplementary-700 font-medium leading-tight">
                Već imate nalog?
              </CustomText>
              <Button
                text="Ulogujte se!"
                type="text"
                onPress={() => {
                  navigation.navigate('Login');
                }}
              />
            </View>
            <View className="w-full h-px bg-suplementary-500" />
            <Pressable
              className="flex-row items-center gap-3 mb-8"
              onPress={() => navigation.navigate('Home')}>
              <CustomText className="font-medium text-text-suplementary-700">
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

export default Register;
