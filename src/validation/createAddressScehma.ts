import * as yup from 'yup';
const createAddressSchema = yup.object().shape({
  city: yup.object().required('Grad je obavezan'),
  district: yup.object().required('Opština je obavezna'),
  street: yup.string().required('Adresa je obavezna'),
});

export default createAddressSchema;
