export const SORT_FIELDS = {
  FIRST_NAME: 'firstName',
  LAST_NAME: 'lastName',
  EMAIL: 'email',
  DEPARTMENT: 'department',
};

export const SORT_DIRECTIONS = {
  ASC: 'asc',
  DESC: 'desc',
};

export const sortUsers = (users, field, direction = SORT_DIRECTIONS.ASC) => {
  if (!field || !users.length) return users;

  const sorted = [...users].sort((a, b) => {
    const valueA = (a[field] ?? '').toString().toLowerCase();
    const valueB = (b[field] ?? '').toString().toLowerCase();

    if (valueA < valueB) return direction === SORT_DIRECTIONS.ASC ? -1 : 1;
    if (valueA > valueB) return direction === SORT_DIRECTIONS.ASC ? 1 : -1;
    return 0;
  });

  return sorted;
};
