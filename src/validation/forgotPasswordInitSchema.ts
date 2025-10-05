import * as yup from 'yup';
const forgotPasswordInitSchema = yup.object().shape({
  email: yup
    .string()
    .email('Neispravan format mejla')
    .required('Email polje je obavezno'),
});

export type ForgotInitFormValues = yup.InferType<
  typeof forgotPasswordInitSchema
>;

export default forgotPasswordInitSchema;
