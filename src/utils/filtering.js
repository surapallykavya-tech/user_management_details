export const searchUsers = (users, query) => {
  if (!query?.trim()) return users;

  const normalizedQuery = query.trim().toLowerCase();

  return users.filter((user) => {
    const searchableFields = [
      user.firstName,
      user.lastName,
      user.email,
      user.department,
    ];

    return searchableFields.some((field) =>
      (field ?? '').toLowerCase().includes(normalizedQuery),
    );
  });
};

export const filterUsers = (users, filters) => {
  if (!filters) return users;

  const activeFilters = Object.entries(filters).filter(
    ([, value]) => value?.trim(),
  );

  if (activeFilters.length === 0) return users;

  return users.filter((user) =>
    activeFilters.every(([key, value]) => {
      const fieldValue = (user[key] ?? '').toLowerCase();
      return fieldValue.includes(value.trim().toLowerCase());
    }),
  );
};

export const paginateUsers = (users, page, pageSize) => {
  const totalItems = users.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return {
    paginatedUsers: users.slice(startIndex, endIndex),
    totalItems,
    totalPages,
    currentPage: safePage,
    startIndex: totalItems === 0 ? 0 : startIndex + 1,
    endIndex: Math.min(endIndex, totalItems),
  };
};
