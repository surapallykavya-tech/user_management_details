import { getDepartmentColor } from '../utils/departmentColors.js';

const UserTable = ({ users, onEdit, onDelete }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full divide-y divide-primary-100">
      <thead className="bg-gradient-to-r from-primary-600 to-violet-600">
        <tr>
          {['ID', 'First Name', 'Last Name', 'Email', 'Department', 'Actions'].map(
            (header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-white/90"
              >
                {header}
              </th>
            ),
          )}
        </tr>
      </thead>
      <tbody className="divide-y divide-primary-50 bg-white">
        {users.map((user, index) => (
          <tr
            key={user.id}
            className={`transition-colors hover:bg-primary-50/60 ${
              index % 2 === 0 ? 'bg-white' : 'bg-surface-50/80'
            }`}
          >
            <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-primary-600">
              #{user.id}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-sm font-semibold text-gray-900">
              {user.firstName}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
              {user.lastName}
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-sm text-indigo-600">
              {user.email}
            </td>
            <td className="whitespace-nowrap px-4 py-3">
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${getDepartmentColor(user.department)}`}
              >
                {user.department}
              </span>
            </td>
            <td className="whitespace-nowrap px-4 py-3 text-sm">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(user)}
                  className="rounded-lg bg-primary-50 px-3 py-1 text-primary-700 transition-colors hover:bg-primary-100 hover:text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(user)}
                  className="rounded-lg bg-red-50 px-3 py-1 text-red-600 transition-colors hover:bg-red-100 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default UserTable;
