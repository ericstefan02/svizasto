/* eslint-disable react-native/no-inline-styles */
import {SafeAreaView} from 'react-native-safe-area-context';
import HeaderBasicBar from '../components/layout/HeaderBasicBar';
import {useEffect, useRef, useState} from 'react';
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
import Button from '../components/common/Button';
import {useCustomRoute} from '../hooks/useCustomRoute';
import CustomKeyboardAvoidingView from '../components/common/CustomKeyboardAvoidingView';

interface AddressForm {
  district: District | null;
  city: City | null;
  street: string;
  label: string;
}

const AddressCreationScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useCustomRoute<'AddressCreationScreen'>();
  const user = useUserStore(state => state.user);
  const addUserAddress = useUserStore(state => state.addUserAddress);
  const editUserAddress = useUserStore(state => state.updateUserAddress);
  const [loading, setLoading] = useState(false);

  const address = route.params?.address;

  const [cities, setCities] = useState<City[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);

  const hasDistricts = districts.length > 0;

  const isFirstRender = useRef(true);

  const formik = useFormik<AddressForm>({
    initialValues: {
      district: address?.district || null,
      city: address?.city || null,
      street: address?.street || '',
      label: address?.label || '',
    },
    validationSchema: createAddressSchema(hasDistricts),
    onSubmit: values => handleSubmit(values),
  });

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    formik.setFieldValue('district', null);
    setDistricts([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values.city]);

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

  const createAddress = async (body: AddressBody) => {
    try {
      const newAddress = await addressServices.createAddress(body);
      addUserAddress(newAddress);
    } catch (err) {
      console.log('Error while creating address', err);
      throw err;
    }
  };

  const updateAddress = async (body: AddressBody) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const {type, ...updateBody} = body;
      const updatedAddress = await addressServices.updateAddress(
        address!.id,
        updateBody,
      );
      editUserAddress(address!.id, updatedAddress);
    } catch (err) {
      console.log('Error while updating user address', err);
      throw err;
    }
  };

  const handleSubmit = async (values: AddressForm) => {
    if (loading || !user) {
      return;
    }
    try {
      setLoading(true);
      const {district, city, street, label} = values;
      const body: AddressBody = {
        districtId: district?.id || null,
        cityId: city!.id,
        userId: user?.id,
        type: 'USER_ADDRESS',
        organizationId: null,
        street,
        label,
      };
      if (address) {
        await updateAddress(body);
      } else {
        await createAddress(body);
      }
      navigation.goBack();
    } catch (err) {
      console.log('Error while submiting address form', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-suplementary-100">
      <HeaderBasicBar screenName={address ? 'Izmeni adresu' : 'Dodaj adresu'} />
      <CustomKeyboardAvoidingView>
        <ScrollView
          className="px-4 bg-neutral-50 rounded-t-3xl"
          contentContainerStyle={{flexGrow: 1}}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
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
            <Button
              text={address ? 'Izmeni adresu' : 'Dodaj adresu'}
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

export default AddressCreationScreen;
