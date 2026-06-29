import { describe, it, expect } from 'vitest';
import { sortUsers, SORT_DIRECTIONS } from '../src/utils/sorting.js';

const mockUsers = [
  { id: 1, firstName: 'Charlie', lastName: 'Brown', email: 'c@e.com', department: 'Sales' },
  { id: 2, firstName: 'Alice', lastName: 'Smith', email: 'a@e.com', department: 'HR' },
  { id: 3, firstName: 'Bob', lastName: 'Jones', email: 'b@e.com', department: 'Finance' },
];

describe('sortUsers', () => {
  it('sorts by firstName ascending', () => {
    const sorted = sortUsers(mockUsers, 'firstName', SORT_DIRECTIONS.ASC);
    expect(sorted.map((u) => u.firstName)).toEqual(['Alice', 'Bob', 'Charlie']);
  });

  it('sorts by firstName descending', () => {
    const sorted = sortUsers(mockUsers, 'firstName', SORT_DIRECTIONS.DESC);
    expect(sorted.map((u) => u.firstName)).toEqual(['Charlie', 'Bob', 'Alice']);
  });

  it('sorts by lastName ascending', () => {
    const sorted = sortUsers(mockUsers, 'lastName', SORT_DIRECTIONS.ASC);
    expect(sorted.map((u) => u.lastName)).toEqual(['Brown', 'Jones', 'Smith']);
  });

  it('sorts by email ascending', () => {
    const sorted = sortUsers(mockUsers, 'email', SORT_DIRECTIONS.ASC);
    expect(sorted.map((u) => u.email)).toEqual(['a@e.com', 'b@e.com', 'c@e.com']);
  });

  it('sorts by department ascending', () => {
    const sorted = sortUsers(mockUsers, 'department', SORT_DIRECTIONS.ASC);
    expect(sorted.map((u) => u.department)).toEqual(['Finance', 'HR', 'Sales']);
  });

  it('returns original array when field is null', () => {
    const sorted = sortUsers(mockUsers, null, SORT_DIRECTIONS.ASC);
    expect(sorted).toEqual(mockUsers);
  });

  it('does not mutate the original array', () => {
    const copy = [...mockUsers];
    sortUsers(mockUsers, 'firstName', SORT_DIRECTIONS.ASC);
    expect(mockUsers).toEqual(copy);
  });
});
