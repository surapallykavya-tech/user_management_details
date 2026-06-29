export const DEPARTMENT_COLORS = {
  Engineering: 'bg-blue-100 text-blue-800 ring-blue-200',
  HR: 'bg-purple-100 text-purple-800 ring-purple-200',
  Finance: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Marketing: 'bg-pink-100 text-pink-800 ring-pink-200',
  Operations: 'bg-amber-100 text-amber-800 ring-amber-200',
  Sales: 'bg-indigo-100 text-indigo-800 ring-indigo-200',
};

export const getDepartmentColor = (department) =>
  DEPARTMENT_COLORS[department] ?? 'bg-slate-100 text-slate-800 ring-slate-200';
