const REQUIRED_FIELDS = [
  ['firstName', 'First Name'],
  ['lastName', 'Last Name'],
  ['age', 'Age'],
  ['dateOfJoining', 'Date of Joining'],
  ['title', 'Title'],
  ['department', 'Department'],
  ['employeeType', 'Employee Type'],
];

const isBlank = (value) =>
  value === undefined || value === null || String(value).trim() === '';

// Returns an object of field -> error message; empty when the data is valid.
// Shared by the create and edit forms so both enforce the same rules.
export const validateEmployee = (data) => {
  const errors = {};
  REQUIRED_FIELDS.forEach(([field, label]) => {
    if (isBlank(data[field])) errors[field] = `${label} is required`;
  });
  if (!errors.age) {
    const age = Number(data.age);
    if (!Number.isInteger(age) || age < 20 || age > 70) {
      errors.age = 'Age must be a whole number between 20 and 70';
    }
  }
  return errors;
};
