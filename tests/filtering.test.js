import { describe, it, expect } from 'vitest';
import {
  searchUsers,
  filterUsers,
  paginateUsers,
} from '../src/utils/filtering.js';

const mockUsers = [
  { id: 1, firstName: 'Leanne', lastName: 'Graham', email: 'leanne@april.biz', department: 'Engineering' },
  { id: 2, firstName: 'Ervin', lastName: 'Howell', email: 'shanna@april.biz', department: 'HR' },
  { id: 3, firstName: 'Clementine', lastName: 'DuBuque', email: 'nathan@april.biz', department: 'Finance' },
  { id: 4, firstName: 'Patricia', lastName: 'Lebsack', email: 'julianne@april.biz', department: 'Marketing' },
  { id: 5, firstName: 'Dennis', lastName: 'Schulist', email: 'dennis@april.biz', department: 'Operations' },
];

describe('searchUsers', () => {
  it('returns all users when query is empty', () => {
    expect(searchUsers(mockUsers, '')).toEqual(mockUsers);
    expect(searchUsers(mockUsers, '   ')).toEqual(mockUsers);
  });

  it('searches by first name', () => {
    const result = searchUsers(mockUsers, 'leanne');
    expect(result).toHaveLength(1);
    expect(result[0].firstName).toBe('Leanne');
  });

  it('searches by last name', () => {
    const result = searchUsers(mockUsers, 'howell');
    expect(result).toHaveLength(1);
    expect(result[0].lastName).toBe('Howell');
  });

  it('searches by email', () => {
    const result = searchUsers(mockUsers, 'nathan@');
    expect(result).toHaveLength(1);
    expect(result[0].email).toBe('nathan@april.biz');
  });

  it('searches by department', () => {
    const result = searchUsers(mockUsers, 'marketing');
    expect(result).toHaveLength(1);
    expect(result[0].department).toBe('Marketing');
  });

  it('is case insensitive', () => {
    const result = searchUsers(mockUsers, 'DENNIS');
    expect(result).toHaveLength(1);
  });

  it('returns empty array when no matches', () => {
    expect(searchUsers(mockUsers, 'nonexistent')).toEqual([]);
  });
});

describe('filterUsers', () => {
  it('returns all users when no filters are active', () => {
    expect(filterUsers(mockUsers, {})).toEqual(mockUsers);
    expect(
      filterUsers(mockUsers, { firstName: '', lastName: '', email: '', department: '' }),
    ).toEqual(mockUsers);
  });

  it('filters by first name', () => {
    const result = filterUsers(mockUsers, { firstName: 'Pat' });
    expect(result).toHaveLength(1);
    expect(result[0].firstName).toBe('Patricia');
  });

  it('filters by department', () => {
    const result = filterUsers(mockUsers, { department: 'HR' });
    expect(result).toHaveLength(1);
    expect(result[0].department).toBe('HR');
  });

  it('applies multiple filters together', () => {
    const result = filterUsers(mockUsers, {
      firstName: 'Clementine',
      department: 'Finance',
    });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(3);
  });

  it('performs partial matching', () => {
    const result = filterUsers(mockUsers, { email: 'april' });
    expect(result).toHaveLength(5);
  });
});

describe('paginateUsers', () => {
  it('returns first page of results', () => {
    const result = paginateUsers(mockUsers, 1, 2);
    expect(result.paginatedUsers).toHaveLength(2);
    expect(result.paginatedUsers[0].id).toBe(1);
    expect(result.paginatedUsers[1].id).toBe(2);
    expect(result.totalItems).toBe(5);
    expect(result.totalPages).toBe(3);
    expect(result.currentPage).toBe(1);
    expect(result.startIndex).toBe(1);
    expect(result.endIndex).toBe(2);
  });

  it('returns second page of results', () => {
    const result = paginateUsers(mockUsers, 2, 2);
    expect(result.paginatedUsers).toHaveLength(2);
    expect(result.paginatedUsers[0].id).toBe(3);
    expect(result.currentPage).toBe(2);
    expect(result.startIndex).toBe(3);
    expect(result.endIndex).toBe(4);
  });

  it('handles last page with partial results', () => {
    const result = paginateUsers(mockUsers, 3, 2);
    expect(result.paginatedUsers).toHaveLength(1);
    expect(result.endIndex).toBe(5);
  });

  it('clamps page to valid range', () => {
    const result = paginateUsers(mockUsers, 99, 2);
    expect(result.currentPage).toBe(3);
  });

  it('handles empty user list', () => {
    const result = paginateUsers([], 1, 10);
    expect(result.paginatedUsers).toEqual([]);
    expect(result.totalItems).toBe(0);
    expect(result.totalPages).toBe(1);
    expect(result.startIndex).toBe(0);
    expect(result.endIndex).toBe(0);
  });
});
