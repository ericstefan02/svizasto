export const getFieldError = (formik: any, fieldName: string) => {
  return formik.touched[fieldName] && formik.errors[fieldName]
    ? formik.errors[fieldName]
    : '';
};
