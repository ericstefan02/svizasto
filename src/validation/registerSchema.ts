import * as yup from 'yup';

const registerSchema = yup.object().shape({
  fullName: yup.string().when('organization', {
    is: (organization: any) =>
      organization?.name !== 'Udruženje penzionerski servis',
    then: schema => schema.required('Ime i prezime su obavezni'),
    otherwise: schema => schema.notRequired(),
  }),
  email: yup.string().when('organization', {
    is: (organization: any) =>
      organization?.name !== 'Udruženje penzionerski servis',
    then: schema =>
      schema
        .email('Neispravan format mejla')
        .required('Email polje je obavezno'),
    otherwise: schema => schema.notRequired(),
  }),
  password: yup.string().when('organization', {
    is: (organization: any) =>
      organization?.name !== 'Udruženje penzionerski servis',
    then: schema =>
      schema
        .required('Lozinka je obavezna')
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          'Lozinka mora imati najmanje osam karaktera, uključujući bar jedno veliko slovo, jedno malo slovo, jedan broj i jedan specijalni karakter',
        ),
    otherwise: schema => schema.notRequired(),
  }),
  confirmPassword: yup.string().when('organization', {
    is: (organization: any) =>
      organization?.name !== 'Udruženje penzionerski servis',
    then: schema =>
      schema
        .required('Potvrda loznike je obavezna')
        .oneOf([yup.ref('password')], 'Lozinke se ne podudaraju'),
    otherwise: schema => schema.notRequired(),
  }),
  userUniqueIdentifier: yup.string().when('organization', {
    is: (organization: any) =>
      organization?.name === 'Udruženje penzionerski servis',
    then: schema => schema.required('Registarski broj je obavezan'),
    otherwise: schema => schema.notRequired(),
  }),
  organization: yup.object().required('Organizacija je obavezna'),
  childOrganization: yup.object().when('organization', {
    is: (organization: any) =>
      (organization?.childOrganizations?.length || 0) > 0,
    then: schema => schema.required('Jedinica organizacije je obavezna'),
    otherwise: schema => schema.notRequired(),
  }),
  phoneNumber: yup.string().when('organization', {
    is: (organization: any) =>
      organization?.name !== 'Udruženje penzionerski servis',
    then: schema =>
      schema
        .required('Broj telefona je obavezan')
        .matches(
          /^\+381\s?6[0-9]\s?[\d]{3}[\s-]?[\d]{3,4}$/,
          'Neispravan format broja telefona, unesite u formatu +381XXXXXXXX',
        ),
    otherwise: schema => schema.notRequired(),
  }),
});

export type RegisterFormValues = yup.InferType<typeof registerSchema>;

export default registerSchema;
