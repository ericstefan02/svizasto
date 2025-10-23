import * as yup from 'yup';

const passwordConfirmSchema = yup.object().shape({
  password: yup.string().required('Lozinka je obavezna'),
});

export type passwordConfirmFormValues = yup.InferType<
  typeof passwordConfirmSchema
>;

export default passwordConfirmSchema;
