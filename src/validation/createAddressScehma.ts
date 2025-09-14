import * as yup from 'yup';

const createAddressSchema = (hasDistricts: boolean) => {
  const schema = {
    city: yup.object().required('Grad je obavezan'),
    street: yup.string().required('Adresa je obavezna'),
  };

  if (hasDistricts) {
    Object.assign(schema, {
      district: yup.object().required('Opština je obavezna'),
    });
  }

  return yup.object().shape(schema);
};

export default createAddressSchema;
