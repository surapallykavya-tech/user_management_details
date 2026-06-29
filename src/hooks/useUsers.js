import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  getUsers,
  addUser as addUserApi,
  updateUser as updateUserApi,
  deleteUser as deleteUserApi,
} from '../api/userService.js';
import { searchUsers, filterUsers, paginateUsers } from '../utils/filtering.js';
import { sortUsers, SORT_DIRECTIONS } from '../utils/sorting.js';
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
} from '../constants/pagination.js';

const EMPTY_FILTERS = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
};

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(EMPTY_FILTERS);
  const [sortField, setSortField] = useState(null);
  const [sortDirection, setSortDirection] = useState(SORT_DIRECTIONS.ASC);
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      setFetchError(error.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const processedUsers = useMemo(() => {
    let result = users;
    result = searchUsers(result, searchQuery);
    result = filterUsers(result, appliedFilters);
    if (sortField) {
      result = sortUsers(result, sortField, sortDirection);
    }
    return result;
  }, [users, searchQuery, appliedFilters, sortField, sortDirection]);

  const pagination = useMemo(
    () => paginateUsers(processedUsers, page, pageSize),
    [processedUsers, page, pageSize],
  );

  useEffect(() => {
    setPage(DEFAULT_PAGE);
  }, [searchQuery, appliedFilters, sortField, sortDirection, pageSize]);

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleSort = useCallback((field, direction) => {
    setSortField(field);
    setSortDirection(direction);
  }, []);

  const handleApplyFilters = useCallback((newFilters) => {
    setAppliedFilters(newFilters);
    setFilters(newFilters);
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
  }, []);

  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
  }, []);

  const handlePageSizeChange = useCallback((newSize) => {
    setPageSize(newSize);
  }, []);

  const handleAddUser = useCallback(async (userData) => {
    setActionError(null);
    const tempId = Date.now();
    const optimisticUser = { id: tempId, ...userData };

    setUsers((prev) => [...prev, optimisticUser]);

    try {
      const created = await addUserApi(userData);
      setUsers((prev) =>
        prev.map((u) => (u.id === tempId ? created : u)),
      );
      return { success: true };
    } catch (error) {
      setUsers((prev) => prev.filter((u) => u.id !== tempId));
      setActionError(error.message || 'Failed to add user');
      return { success: false, error: error.message };
    }
  }, []);

  const handleUpdateUser = useCallback(async (id, userData) => {
    setActionError(null);
    const previousUsers = users;

    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...userData } : u)),
    );

    try {
      const updated = await updateUserApi(id, userData);
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? updated : u)),
      );
      return { success: true };
    } catch (error) {
      setUsers(previousUsers);
      setActionError(error.message || 'Failed to update user');
      return { success: false, error: error.message };
    }
  }, [users]);

  const handleDeleteUser = useCallback(async (id) => {
    setActionError(null);
    const previousUsers = users;

    setUsers((prev) => prev.filter((u) => u.id !== id));

    try {
      await deleteUserApi(id);
      return { success: true };
    } catch (error) {
      setUsers(previousUsers);
      setActionError(error.message || 'Failed to delete user');
      return { success: false, error: error.message };
    }
  }, [users]);

  const clearActionError = useCallback(() => {
    setActionError(null);
  }, []);

  return {
    users: pagination.paginatedUsers,
    allUsersCount: users.length,
    totalItems: pagination.totalItems,
    totalPages: pagination.totalPages,
    currentPage: pagination.currentPage,
    startIndex: pagination.startIndex,
    endIndex: pagination.endIndex,
    loading,
    fetchError,
    actionError,
    searchQuery,
    filters,
    appliedFilters,
    sortField,
    sortDirection,
    pageSize,
    fetchUsers,
    handleSearch,
    handleSort,
    handleApplyFilters,
    handleResetFilters,
    setFilters,
    handlePageChange,
    handlePageSizeChange,
    handleAddUser,
    handleUpdateUser,
    handleDeleteUser,
    clearActionError,
  };
};
