import { useState, useCallback } from 'react';
import { useUsers } from '../hooks/useUsers.js';
import Header from '../components/Header.jsx';
import SearchBar from '../components/SearchBar.jsx';
import SortDropdown from '../components/SortDropdown.jsx';
import FilterPopup from '../components/FilterPopup.jsx';
import UserTable from '../components/UserTable.jsx';
import UserModal from '../components/UserModal.jsx';
import Pagination from '../components/Pagination.jsx';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';

const MODAL_MODES = {
  ADD: 'add',
  EDIT: 'edit',
  DELETE: 'delete',
};

const Dashboard = () => {
  const {
    users,
    allUsersCount,
    totalItems,
    totalPages,
    currentPage,
    startIndex,
    endIndex,
    loading,
    fetchError,
    actionError,
    searchQuery,
    filters,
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
  } = useUsers();

  const [modalMode, setModalMode] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const closeModal = useCallback(() => {
    setModalMode(null);
    setSelectedUser(null);
    clearActionError();
  }, [clearActionError]);

  const openAddModal = useCallback(() => {
    setSelectedUser(null);
    setModalMode(MODAL_MODES.ADD);
  }, []);

  const openEditModal = useCallback((user) => {
    setSelectedUser(user);
    setModalMode(MODAL_MODES.EDIT);
  }, []);

  const openDeleteModal = useCallback((user) => {
    setSelectedUser(user);
    setModalMode(MODAL_MODES.DELETE);
  }, []);

  const handleFilterChange = useCallback(
    (key, value) => {
      setFilters({ ...filters, [key]: value });
    },
    [filters, setFilters],
  );

  const handleAddSubmit = async (formData) => {
    const result = await handleAddUser(formData);
    if (result.success) closeModal();
    return result;
  };

  const handleEditSubmit = async (formData) => {
    const result = await handleUpdateUser(selectedUser.id, formData);
    if (result.success) closeModal();
    return result;
  };

  const handleDeleteConfirm = async () => {
    const result = await handleDeleteUser(selectedUser.id);
    if (result.success) closeModal();
  };

  if (loading) {
    return (
      <div className="page-shell">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Loading />
        </div>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="page-shell">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <ErrorMessage
            title="Failed to load users"
            message={fetchError}
            onRetry={fetchUsers}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Header onAddUser={openAddModal} totalUsers={allUsersCount} />

        {actionError && (
          <div className="mb-4">
            <ErrorMessage
              title="Action failed"
              message={actionError}
              onDismiss={clearActionError}
            />
          </div>
        )}

        <div className="card-panel">
          <div className="toolbar-panel flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <SearchBar value={searchQuery} onChange={handleSearch} />

            <div className="flex flex-wrap items-center gap-2">
              <SortDropdown
                sortField={sortField}
                sortDirection={sortDirection}
                onSort={handleSort}
              />
              <button
                type="button"
                onClick={() => setFilterOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2.5 text-sm font-medium text-violet-700 shadow-sm transition-colors hover:bg-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filter
              </button>
            </div>
          </div>

          {users.length === 0 ? (
            <EmptyState />
          ) : (
            <UserTable
              users={users}
              onEdit={openEditModal}
              onDelete={openDeleteModal}
            />
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            startIndex={startIndex}
            endIndex={endIndex}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        </div>
      </div>

      <UserModal
        isOpen={modalMode === MODAL_MODES.ADD}
        onClose={closeModal}
        title="Add User"
        onSubmit={handleAddSubmit}
        submitLabel="Add User"
      />

      <UserModal
        isOpen={modalMode === MODAL_MODES.EDIT}
        onClose={closeModal}
        title="Edit User"
        initialValues={selectedUser}
        onSubmit={handleEditSubmit}
        submitLabel="Update User"
      />

      {modalMode === MODAL_MODES.DELETE && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary-900/40 p-4 backdrop-blur-sm">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-sm rounded-2xl border border-red-100 bg-white p-6 shadow-xl"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
              <svg className="h-5 w-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h2 id="delete-title" className="text-lg font-semibold text-gray-900">
              Delete User
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Are you sure you want to delete{' '}
              <span className="font-medium">
                {selectedUser.firstName} {selectedUser.lastName}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <FilterPopup
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onFilterChange={handleFilterChange}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    </div>
  );
};

export default Dashboard;
