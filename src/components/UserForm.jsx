import { useState, useEffect, useRef } from 'react';
import { DEPARTMENTS } from '../api/userService.js';
import {
  validateUserForm,
  isFormValid,
  trimUserValues,
  isDuplicateSubmission,
} from '../utils/validation.js';

const EMPTY_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
};

const UserForm = ({ initialValues, onSubmit, onCancel, submitLabel = 'Save' }) => {
  const [values, setValues] = useState(initialValues || EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const lastSubmittedRef = useRef(null);

  useEffect(() => {
    setValues(initialValues || EMPTY_FORM);
    setErrors({});
    lastSubmittedRef.current = null;
  }, [initialValues]);

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = trimUserValues(values);
    const validationErrors = validateUserForm(trimmed);

    if (!isFormValid(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    if (isDuplicateSubmission(trimmed, lastSubmittedRef.current)) {
      return;
    }

    setSubmitting(true);
    const result = await onSubmit(trimmed);
    setSubmitting(false);

    if (result?.success !== false) {
      lastSubmittedRef.current = trimmed;
    }
  };

  const fields = [
    { key: 'firstName', label: 'First Name', type: 'text' },
    { key: 'lastName', label: 'Last Name', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {fields.map(({ key, label, type }) => (
        <div key={key}>
          <label
            htmlFor={key}
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            {label}
          </label>
          <input
            id={key}
            type={type}
            value={values[key]}
            onChange={(e) => handleChange(key, e.target.value)}
            className={`block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 ${
              errors[key]
                ? 'border-red-300 focus:border-red-500'
                : 'border-gray-300 focus:border-primary-500'
            }`}
          />
          {errors[key] && (
            <p className="mt-1 text-sm text-red-600" role="alert">
              {errors[key]}
            </p>
          )}
        </div>
      ))}

      <div>
        <label
          htmlFor="department"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Department
        </label>
        <select
          id="department"
          value={values.department}
          onChange={(e) => handleChange('department', e.target.value)}
          className={`block w-full rounded-lg border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 ${
            errors.department
              ? 'border-red-300 focus:border-red-500'
              : 'border-gray-300 focus:border-primary-500'
          }`}
        >
          <option value="">Select department</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
        {errors.department && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {errors.department}
          </p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 rounded-xl bg-gradient-to-r from-primary-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Saving...' : submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default UserForm;
