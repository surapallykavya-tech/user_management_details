const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateUserForm = (values) => {
  const errors = {};
  const firstName = values.firstName?.trim() ?? '';
  const lastName = values.lastName?.trim() ?? '';
  const email = values.email?.trim() ?? '';
  const department = values.department?.trim() ?? '';

  if (!firstName) {
    errors.firstName = 'First name is required';
  }

  if (!lastName) {
    errors.lastName = 'Last name is required';
  }

  if (!email) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!department) {
    errors.department = 'Department is required';
  }

  return errors;
};

export const isFormValid = (errors) => Object.keys(errors).length === 0;

export const trimUserValues = (values) => ({
  firstName: values.firstName?.trim() ?? '',
  lastName: values.lastName?.trim() ?? '',
  email: values.email?.trim() ?? '',
  department: values.department?.trim() ?? '',
});

export const isDuplicateSubmission = (current, previous) => {
  if (!previous) return false;
  const trimmedCurrent = trimUserValues(current);
  const trimmedPrevious = trimUserValues(previous);
  return (
    trimmedCurrent.firstName === trimmedPrevious.firstName &&
    trimmedCurrent.lastName === trimmedPrevious.lastName &&
    trimmedCurrent.email === trimmedPrevious.email &&
    trimmedCurrent.department === trimmedPrevious.department
  );
};
