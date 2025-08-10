/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import BottomFixedButton from '../components/common/BottomFixedButton';
import {useState} from 'react';
import {ScrollView, View} from 'react-native';
import Input from '../components/common/Input';
import {useFormik} from 'formik';
import createAddressSchema, {
  CreateAddressFormValues,
} from '../validation/createAddressScehma';
import userServices from '../services/userServices';
import {AddressBody} from '../interfaces';
import useUserStore from '../stores/useUserStore';
import {getFieldError} from '../utils/formHelpers';
import {useNavigation} from '@react-navigation/native';

const AddressCreationScreen: React.FC = () => {
  const navigation = useNavigation();
  const user = useUserStore(state => state.user);
  const addUserAddress = useUserStore(state => state.addUserAddress);
  const [loading, setLoading] = useState(false);

  const formik = useFormik<CreateAddressFormValues>({
    initialValues: {
      state: '',
      district: '',
      city: '',
      address: '',
    },
    validationSchema: createAddressSchema,
    onSubmit: values => createAddress(values),
  });

  const createAddress = async (values: CreateAddressFormValues) => {
    if (loading || !user) {
      return;
    }
    try {
      setLoading(true);
      const body: AddressBody = {...values, userId: user?.id};
      const newAddress = await userServices.createUserAddress(body);
      addUserAddress(newAddress);
      navigation.goBack();
    } catch (err) {
      console.log('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-700">
      <HeaderBasicBar screenName="Dodaj adresu" />
      <ScrollView className="px-4" contentContainerStyle={{flexGrow: 1}}>
        <View className="items-center justify-center grow max-w-[320px] mx-auto w-full gap-4">
          <Input
            value={formik.values.state}
            onChangeText={formik.handleChange('state')}
            onBlur={formik.handleBlur('state')}
            errorMessage={getFieldError(formik, 'state')}
            placeholder="Država"
          />
          <Input
            value={formik.values.district}
            onChangeText={formik.handleChange('district')}
            onBlur={formik.handleBlur('district')}
            errorMessage={getFieldError(formik, 'district')}
            placeholder="Okrug"
          />
          <Input
            value={formik.values.city}
            onChangeText={formik.handleChange('city')}
            onBlur={formik.handleBlur('city')}
            errorMessage={getFieldError(formik, 'city')}
            placeholder="Grad"
          />
          <Input
            value={formik.values.address}
            onChangeText={formik.handleChange('address')}
            onBlur={formik.handleBlur('address')}
            errorMessage={getFieldError(formik, 'address')}
            placeholder="Adresa"
          />
        </View>
      </ScrollView>
      <BottomFixedButton
        isLoading={loading}
        text="Dodaj adresu"
        onPress={() => formik.handleSubmit()}
      />
    </SafeAreaView>
  );
};

export default AddressCreationScreen;
