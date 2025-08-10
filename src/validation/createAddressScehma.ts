import * as yup from 'yup';
const createAddressSchema = yup.object().shape({
  state: yup.string().required('Država je obavezna'),
  city: yup.string().required('Grad je obavezan'),
  district: yup.string().required('Okrug je obavezan'),
  address: yup.string().required('Adresa je obavezna'),
});

export type CreateAddressFormValues = yup.InferType<typeof createAddressSchema>;

export default createAddressSchema;
