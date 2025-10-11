import * as yup from 'yup';

const resetPasswordSchema = yup.object().shape({
  password: yup
    .string()
    .required('Lozinka je obavezna')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      'Lozinka mora imati najmanje osam karaktera, uključujući bar jedno veliko slovo, jedno malo slovo, jedan broj i jedan specijalni karakter',
    ),
  confirmPassword: yup
    .string()
    .required('Potvrda lozinke je obavezna')
    .oneOf([yup.ref('password')], 'Lozinke se ne podudaraju'),
});

export type resetPasswordFormValues = yup.InferType<typeof resetPasswordSchema>;

export default resetPasswordSchema;
