import {View} from 'react-native';
import CustomText from '../common/CustomText';
import useUserStore from '../../stores/useUserStore';
import {useFormik} from 'formik';
import userEditSchema, {
  UserEditFormValues,
} from '../../validation/userEditSchema';
import Input from '../common/Input';
import {getFieldError} from '../../utils/formHelpers';
import Button from '../common/Button';
import {useState} from 'react';
import userServices from '../../services/userServices';
import Toast from 'react-native-toast-message';

const UserEditForm: React.FC = () => {
  const user = useUserStore(state => state.user);
  const setUser = useUserStore(state => state.setUser);

  const formik = useFormik<UserEditFormValues>({
    initialValues: {
      email: user?.email as string,
      fullName: user?.fullName as string,
      phoneNumber: user?.phoneNumber as string,
      additionalPhoneNumber: user?.additionalPhoneNumber,
    },
    validationSchema: userEditSchema,
    onSubmit: values => editUser(values),
  });

  const [loading, setLoading] = useState(false);

  const editUser = async (values: UserEditFormValues) => {
    try {
      setLoading(true);
      const updatedUser = await userServices.editUser(
        user?.id as string,
        values,
      );
      Toast.show({
        text1: 'Uspeh',
        text2: 'Uspešno ste izmenili podatke',
        type: 'success',
      });
      setUser(updatedUser);
    } catch (err) {
      Toast.show({
        text1: 'Greška',
        text2:
          'Žao nam je, došlo je do greške prilikom izmene podataka, molimo Vas pokušajte ponovo kasnije',
        type: 'error',
        visibilityTime: 6000,
      });
      console.log('Error while editing user profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="gap-4">
      <View className="gap-2">
        <CustomText className="text-suplementary-700">Email</CustomText>
        <Input
          value={formik.values.email}
          onChangeText={formik.handleChange('email')}
          onBlur={formik.handleBlur('email')}
          errorMessage={getFieldError(formik, 'email')}
          placeholder="Email"
        />
      </View>
      <View className="gap-2">
        <CustomText className="text-suplementary-700">Ime i prezime</CustomText>
        <Input
          value={formik.values.fullName}
          onChangeText={formik.handleChange('fullName')}
          onBlur={formik.handleBlur('fullName')}
          errorMessage={getFieldError(formik, 'fullName')}
          placeholder="Ime i prezime"
        />
      </View>
      <View className="gap-2">
        <CustomText className="text-suplementary-700">Broj telefona</CustomText>
        <Input
          value={formik.values.phoneNumber}
          onChangeText={formik.handleChange('phoneNumber')}
          onBlur={formik.handleBlur('phoneNumber')}
          errorMessage={getFieldError(formik, 'phoneNumber')}
          placeholder="Broj telefona"
        />
      </View>
      <View className="gap-2">
        <CustomText className="text-suplementary-700">
          Dodatni broj telefona
        </CustomText>
        <Input
          value={formik.values.additionalPhoneNumber as string}
          onChangeText={formik.handleChange('additionalPhoneNumber')}
          onBlur={formik.handleBlur('additionalPhoneNumber')}
          errorMessage={getFieldError(formik, 'additionalPhoneNumber')}
          placeholder="Dodatni broj telefona"
        />
      </View>
      <Button
        text="Izmeni"
        textSize="text-lg"
        rounded="rounded-md"
        paddingVertical="py-5"
        stretched={true}
        isLoading={loading}
        onPress={() => formik.handleSubmit()}
        disabled={!formik.dirty}
      />
    </View>
  );
};

export default UserEditForm;
