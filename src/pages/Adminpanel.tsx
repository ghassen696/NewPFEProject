import { useState, useMemo } from "react";

interface User {
  username: string;
  email: string;
  role: "admin" | "user";
  employee_id: string;
  status: "active" | "pending";
}

export default function AdminPanel() {
  // --- Sample data ---
  const initialUsers: User[] = [
    { username: "john", email: "john@example.com", role: "admin", employee_id: "E123", status: "active" },
    { username: "jane", email: "jane@example.com", role: "user", employee_id: "E456", status: "pending" },
    { username: "mike", email: "mike@example.com", role: "user", employee_id: "E789", status: "active" },
    { username: "sara", email: "sara@example.com", role: "admin", employee_id: "E321", status: "active" },
    { username: "lucas", email: "lucas@example.com", role: "user", employee_id: "E654", status: "pending" },
    { username: "emma", email: "emma@example.com", role: "user", employee_id: "E777", status: "active" },
    { username: "alex", email: "alex@example.com", role: "user", employee_id: "E888", status: "active" },
    { username: "chris", email: "chris@example.com", role: "admin", employee_id: "E999", status: "active" },
    { username: "zoe", email: "zoe@example.com", role: "user", employee_id: "E111", status: "pending" },
    { username: "paul", email: "paul@example.com", role: "user", employee_id: "E222", status: "active" },
  ];

  const [users, setUsers] = useState<User[]>(initialUsers);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [inviteData, setInviteData] = useState({ email: "", role: "user", employee_id: "" });
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  // --- Filtering ---
  const filteredUsers = useMemo(() => {
    return users.filter(
      (u) =>
        u.username.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.employee_id.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);

  // --- Handlers ---
  const handleUpdate = (username: string, data: Partial<User>) => {
    setUsers(users.map((u) => (u.username === username ? { ...u, ...data } : u)));
    setEditingUser(null);
  };

  const handleDelete = (user: User) => {
    setUsers(users.filter((u) => u.username !== user.username));
  };

  const handleActivate = (user: User) => {
    setUsers(users.map((u) => (u.username === user.username ? { ...u, status: "active" } : u)));
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setUsers([
      ...users,
      {
        username: inviteData.email.split("@")[0],
        email: inviteData.email,
        role: inviteData.role as "admin" | "user",
        employee_id: inviteData.employee_id,
        status: "pending",
      },
    ]);
    setInviteData({ email: "", role: "user", employee_id: "" });
  };

  // --- Stats ---
  const stats = [
    { label: "Total Users", value: users.length },
    { label: "Active Users", value: users.filter((u) => u.status === "active").length },
    { label: "Pending Users", value: users.filter((u) => u.status === "pending").length },
    { label: "Admins", value: users.filter((u) => u.role === "admin").length },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🔧 Admin Panel</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage users, roles, and permissions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white dark:bg-boxdark rounded-lg p-4 shadow-sm">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex justify-between items-center">
        <input
          type="text"
          placeholder="Search users..."
          className="w-full md:w-1/3 px-3 py-2 border rounded bg-gray-50 dark:bg-meta-4"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* User List */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">👥 User Management</h2>
        <div className="space-y-4">
          {paginatedUsers.map((user) => (
            <div key={user.username} className="bg-white dark:bg-boxdark p-4 rounded-lg shadow-sm">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{user.username}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                  <span
                    className={`inline-block mt-2 px-2 py-1 rounded text-xs ${
                      user.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </div>
                <div className="space-x-2">
                  <button
                    className="px-3 py-1 text-sm rounded bg-blue-500 text-white hover:bg-blue-600"
                    onClick={() => setEditingUser(user)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 text-sm rounded bg-red-500 text-white hover:bg-red-600"
                    onClick={() => handleDelete(user)}
                  >
                    Delete
                  </button>
                  {user.status === "pending" && (
                    <button
                      className="px-3 py-1 text-sm rounded bg-green-500 text-white hover:bg-green-600"
                      onClick={() => handleActivate(user)}
                    >
                      Activate
                    </button>
                  )}
                </div>
              </div>

              {/* Edit Form */}
              {editingUser?.username === user.username && (
                <div className="mt-4 border-t pt-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Edit User</h4>
                  <input
                    type="text"
                    placeholder="Employee ID"
                    className="w-full mb-2 px-3 py-2 border rounded bg-gray-50 dark:bg-meta-4"
                    value={editingUser.employee_id}
                    onChange={(e) => setEditingUser({ ...editingUser, employee_id: e.target.value })}
                  />
                  <select
                    className="w-full mb-2 px-3 py-2 border rounded bg-gray-50 dark:bg-meta-4"
                    value={editingUser.role}
                    onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value as "admin" | "user" })}
                  >
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                  </select>
                  <div className="flex space-x-2">
                    <button
                      className="px-4 py-2 rounded bg-green-500 text-white"
                      onClick={() => handleUpdate(editingUser.username, editingUser)}
                    >
                      Save
                    </button>
                    <button
                      className="px-4 py-2 rounded bg-gray-300 dark:bg-meta-4"
                      onClick={() => setEditingUser(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center pt-4">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {(page - 1) * pageSize + 1} -{" "}
          {Math.min(page * pageSize, filteredUsers.length)} of {filteredUsers.length}
        </p>
        <div className="space-x-2">
          <button
            disabled={page === 1}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-meta-4 disabled:opacity-50"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Prev
          </button>
          <button
            disabled={page === totalPages}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-meta-4 disabled:opacity-50"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      </div>

      {/* Invite Form */}
      <div>
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">➕ Invite User</h2>
        <form
          onSubmit={handleInvite}
          className="bg-white dark:bg-boxdark p-4 rounded-lg shadow-sm space-y-3"
        >
          <input
            type="email"
            placeholder="Email"
            className="w-full px-3 py-2 border rounded bg-gray-50 dark:bg-meta-4"
            value={inviteData.email}
            onChange={(e) => setInviteData({ ...inviteData, email: e.target.value })}
            required
          />
          <select
            className="w-full px-3 py-2 border rounded bg-gray-50 dark:bg-meta-4"
            value={inviteData.role}
            onChange={(e) => setInviteData({ ...inviteData, role: e.target.value })}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <input
            type="text"
            placeholder="Employee ID"
            className="w-full px-3 py-2 border rounded bg-gray-50 dark:bg-meta-4"
            value={inviteData.employee_id}
            onChange={(e) => setInviteData({ ...inviteData, employee_id: e.target.value })}
          />
          <button
            type="submit"
            className="w-full px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
          >
            Send Invite
          </button>
        </form>
      </div>
    </div>
  );
}
