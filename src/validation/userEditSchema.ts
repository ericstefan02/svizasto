import * as yup from 'yup';

const userEditSchema = yup.object().shape({
  email: yup
    .string()
    .email('Neispravan format mejla')
    .required('Email polje je obavezno'),
  fullName: yup.string().required('Ime i prezime je obavezno'),
  phoneNumber: yup
    .string()
    .required('Broj telefona je obavezan')
    .matches(
      /^\+381\s?6[0-9]\s?[\d]{3}[\s-]?[\d]{3,4}$/,
      'Neispravan format broja telefona, unesite u formatu +381XXXXXXXX',
    ),
  additionalPhoneNumber: yup
    .string()
    .optional()
    .nullable()
    .matches(
      /^\+381\s?6[0-9]\s?[\d]{3}[\s-]?[\d]{3,4}$/,
      'Neispravan format broja telefona, unesite u formatu +381XXXXXXXX',
    ),
});

export type UserEditFormValues = yup.InferType<typeof userEditSchema>;

export default userEditSchema;
