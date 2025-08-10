import * as yup from 'yup';
const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Neispravan format mejla')
    .required('Email polje je obavezno'),
  password: yup.string().required('Lozinka je obavezna'),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;

export default loginSchema;
