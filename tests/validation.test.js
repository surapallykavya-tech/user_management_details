import { describe, it, expect } from 'vitest';
import {
  validateUserForm,
  isFormValid,
  trimUserValues,
  isDuplicateSubmission,
} from '../src/utils/validation.js';

describe('validateUserForm', () => {
  it('returns no errors for valid input', () => {
    const errors = validateUserForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      department: 'Engineering',
    });
    expect(errors).toEqual({});
    expect(isFormValid(errors)).toBe(true);
  });

  it('requires all fields', () => {
    const errors = validateUserForm({
      firstName: '',
      lastName: '',
      email: '',
      department: '',
    });
    expect(errors.firstName).toBeDefined();
    expect(errors.lastName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.department).toBeDefined();
  });

  it('validates email format', () => {
    const errors = validateUserForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'invalid-email',
      department: 'Engineering',
    });
    expect(errors.email).toBe('Please enter a valid email address');
  });

  it('rejects whitespace-only values', () => {
    const errors = validateUserForm({
      firstName: '   ',
      lastName: '   ',
      email: '   ',
      department: '   ',
    });
    expect(errors.firstName).toBeDefined();
    expect(errors.lastName).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.department).toBeDefined();
  });
});

describe('trimUserValues', () => {
  it('trims whitespace from all fields', () => {
    const result = trimUserValues({
      firstName: '  John  ',
      lastName: '  Doe  ',
      email: '  john@example.com  ',
      department: '  Engineering  ',
    });
    expect(result).toEqual({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      department: 'Engineering',
    });
  });
});

describe('isDuplicateSubmission', () => {
  it('returns false when no previous submission exists', () => {
    expect(
      isDuplicateSubmission(
        { firstName: 'John', lastName: 'Doe', email: 'j@e.com', department: 'HR' },
        null,
      ),
    ).toBe(false);
  });

  it('returns true when values match previous submission', () => {
    const values = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      department: 'Engineering',
    };
    expect(isDuplicateSubmission(values, values)).toBe(true);
  });

  it('returns false when values differ', () => {
    expect(
      isDuplicateSubmission(
        { firstName: 'Jane', lastName: 'Doe', email: 'j@e.com', department: 'HR' },
        { firstName: 'John', lastName: 'Doe', email: 'j@e.com', department: 'HR' },
      ),
    ).toBe(false);
  });
});
