/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import BottomFixedButton from '../components/common/BottomFixedButton';
import {useEffect, useState} from 'react';
import {ScrollView, View} from 'react-native';
import Input from '../components/common/Input';
import {useFormik} from 'formik';
import createAddressSchema from '../validation/createAddressScehma';
import {AddressBody, City, District} from '../interfaces';
import useUserStore from '../stores/useUserStore';
import {getFieldError} from '../utils/formHelpers';
import {useNavigation} from '@react-navigation/native';
import addressServices from '../services/addressServices';
import CustomSelectModal from '../components/common/CustomSelectModal';

interface AddressForm {
  district: District | null;
  city: City | null;
  street: string;
  label: string;
}

const AddressCreationScreen: React.FC = () => {
  const navigation = useNavigation();
  const user = useUserStore(state => state.user);
  const addUserAddress = useUserStore(state => state.addUserAddress);
  const [loading, setLoading] = useState(false);

  const [cities, setCities] = useState<City[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);

  const formik = useFormik<AddressForm>({
    initialValues: {
      district: null,
      city: null,
      street: '',
      label: '',
    },
    validationSchema: createAddressSchema,
    onSubmit: values => createAddress(values),
  });

  useEffect(() => {
    const getAllCities = async () => {
      const response = await addressServices.getAllCities();
      setCities(response);
    };
    getAllCities();
  }, []);

  useEffect(() => {
    const fetchDistrictsForCity = async (cityId: number) => {
      const response = await addressServices.getDistrictsForCity(cityId);
      setDistricts(response);
    };

    if (formik.values.city?.id) {
      fetchDistrictsForCity(formik.values.city?.id);
    } else {
      setDistricts([]);
    }
  }, [formik.values.city?.id]);

  const createAddress = async (values: AddressForm) => {
    if (loading || !user) {
      return;
    }
    try {
      setLoading(true);
      const {district, city, street, label} = values;
      const body: AddressBody = {
        districtId: district!.id,
        cityId: city!.id,
        userId: user?.id,
        type: 'USER_ADDRESS',
        organizationId: null,
        street,
        label,
      };
      const newAddress = await addressServices.createAddress(body);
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
          <CustomSelectModal
            items={cities}
            itemText={'name'}
            modalTitle="Gradovi"
            selectText="Izaberite grad"
            selectedValue={formik.values.city}
            errorMessage={getFieldError(formik, 'city')}
            onSelect={city => {
              formik.setFieldValue('city', city);
              formik.setFieldError('city', '');
            }}
            onClear={() => {
              formik.setFieldValue('city', null);
            }}
          />
          <CustomSelectModal
            items={districts}
            itemText={'name'}
            disabled={!formik.values.city}
            modalTitle="Opštine"
            selectText="Izaberite opštinu"
            selectedValue={formik.values.district}
            errorMessage={getFieldError(formik, 'district')}
            onSelect={district => {
              formik.setFieldValue('district', district);
              formik.setFieldError('district', '');
            }}
            onClear={() => {
              formik.setFieldValue('district', null);
            }}
          />
          <Input
            value={formik.values.street}
            onChangeText={formik.handleChange('street')}
            onBlur={formik.handleBlur('street')}
            errorMessage={getFieldError(formik, 'street')}
            placeholder="Adresa"
          />
          <Input
            value={formik.values.label}
            onChangeText={formik.handleChange('label')}
            onBlur={formik.handleBlur('label')}
            errorMessage={getFieldError(formik, 'label')}
            placeholder="Naziv"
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
