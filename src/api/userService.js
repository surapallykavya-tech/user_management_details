import api from './axios.js';

const DEPARTMENTS = [
  'Engineering',
  'HR',
  'Finance',
  'Marketing',
  'Operations',
  'Sales',
];

export const parseUserName = (fullName) => {
  const parts = (fullName || '').trim().split(/\s+/);
  const firstName = parts[0] || '';
  const lastName = parts.slice(1).join(' ') || '';
  return { firstName, lastName };
};

export const getMockDepartment = (userId) =>
  DEPARTMENTS[(userId - 1) % DEPARTMENTS.length];

export const transformApiUser = (apiUser) => {
  const { firstName, lastName } = parseUserName(apiUser.name);
  return {
    id: apiUser.id,
    firstName,
    lastName,
    email: apiUser.email,
    department: getMockDepartment(apiUser.id),
  };
};

export const transformToApiPayload = (user) => ({
  name: `${user.firstName} ${user.lastName}`.trim(),
  email: user.email,
  username: user.email.split('@')[0],
  phone: '',
  website: '',
  company: { name: user.department },
});

export const getUsers = async () => {
  const { data } = await api.get('/users');
  return data.map(transformApiUser);
};

export const addUser = async (user) => {
  const payload = transformToApiPayload(user);
  const { data } = await api.post('/users', payload);
  const newId = data.id || Date.now();
  return {
    id: newId,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    department: user.department,
  };
};

export const updateUser = async (id, user) => {
  const payload = transformToApiPayload(user);
  await api.put(`/users/${id}`, payload);
  return { id, ...user };
};

export const deleteUser = async (id) => {
  await api.delete(`/users/${id}`);
  return id;
};

export { DEPARTMENTS };
