"use client";

import { useEffect, useMemo, useState } from "react";

import {
  apiGet,
  apiPatch,
  apiPost,
  type PaginatedItems,
  toQueryString,
} from "@/components/dashboard/api-client";
import { FormDialog } from "@/components/dashboard/form-dialog";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

type User = {
  id: string;
  name: string;
  email: string;
  role: "CONTRACTOR" | "LABOR" | "USER";
  createdAt: string;
  updatedAt: string;
};

const USER_ROLES = ["CONTRACTOR", "LABOR", "USER"] as const;

function useList<T>(path: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [total, setTotal] = useState(0);

  const fetchData = useMemo(
    () => async () => {
      setLoading(true);
      setError(null);
      try {
        const query = toQueryString({
          page: String(page),
          limit: String(limit),
        });
        const result = await apiGet<PaginatedItems<T>>(`${path}${query}`);
        setData(result.items);
        setTotal(result.items.length);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data");
      } finally {
        setLoading(false);
      }
    },
    [path, page, limit],
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, page, setPage, total, refetch: fetchData };
}

export default function UsersPage() {
  const {
    data: users,
    loading,
    error,
    page,
    setPage,
    refetch,
  } = useList<User>("/api/users");

  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Create form state
  const [createName, setCreateName] = useState("");
  const [createEmail, setCreateEmail] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [createRole, setCreateRole] =
    useState<(typeof USER_ROLES)[number]>("USER");
  const [createError, setCreateError] = useState<string | null>(null);
  const [createLoading, setCreateLoading] = useState(false);

  // Edit form state
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [editRole, setEditRole] = useState<(typeof USER_ROLES)[number]>("USER");
  const [editError, setEditError] = useState<string | null>(null);
  const [editLoading, setEditLoading] = useState(false);

  // Delete state
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);

  const handleCreate = async () => {
    setCreateError(null);
    setCreateLoading(true);

    try {
      if (!createName.trim()) throw new Error("Name is required");
      if (!createEmail.trim()) throw new Error("Email is required");
      if (!createPassword.trim()) throw new Error("Password is required");
      if (createPassword.length < 6)
        throw new Error("Password must be at least 6 characters");

      await apiPost("/api/users", {
        name: createName.trim(),
        email: createEmail.trim(),
        password: createPassword,
        role: createRole,
      });

      setCreateOpen(false);
      setCreateName("");
      setCreateEmail("");
      setCreatePassword("");
      setCreateRole("USER");
      refetch();
    } catch (err) {
      setCreateError(
        err instanceof Error ? err.message : "Failed to create user",
      );
    } finally {
      setCreateLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!selectedUser) return;

    setEditError(null);
    setEditLoading(true);

    try {
      const updateData: {
        name?: string;
        email?: string;
        password?: string;
        role?: (typeof USER_ROLES)[number];
      } = {};

      if (editName.trim() && editName.trim() !== selectedUser.name) {
        updateData.name = editName.trim();
      }
      if (editEmail.trim() && editEmail.trim() !== selectedUser.email) {
        updateData.email = editEmail.trim();
      }
      if (editPassword.trim()) {
        if (editPassword.length < 6) {
          throw new Error("Password must be at least 6 characters");
        }
        updateData.password = editPassword;
      }
      if (editRole !== selectedUser.role) {
        updateData.role = editRole;
      }

      if (Object.keys(updateData).length === 0) {
        throw new Error("No changes to save");
      }

      await apiPatch(`/api/users/${selectedUser.id}`, updateData);

      setEditOpen(false);
      setSelectedUser(null);
      setEditName("");
      setEditEmail("");
      setEditPassword("");
      setEditRole("USER");
      refetch();
    } catch (err) {
      setEditError(
        err instanceof Error ? err.message : "Failed to update user",
      );
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (userId: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    setDeleteLoading(userId);
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const json = await response.json();
        throw new Error(json.error || "Failed to delete user");
      }
      refetch();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete user");
    } finally {
      setDeleteLoading(null);
    }
  };

  const openEdit = (user: User) => {
    setSelectedUser(user);
    setEditName(user.name);
    setEditEmail(user.email);
    setEditPassword("");
    setEditRole(user.role);
    setEditError(null);
    setEditOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-neutral-500">
            Manage system users and their roles
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>Add User</Button>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4 text-red-700 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>
            {users.length} user{users.length !== 1 ? "s" : ""} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-neutral-500">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="text-neutral-500">No users found</p>
          ) : (
            <div className="space-y-4">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between rounded-lg border border-neutral-200 p-4 dark:border-neutral-800"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-neutral-500">{user.email}</p>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={user.role} />
                      <span className="text-xs text-neutral-400">
                        Created: {new Date(user.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEdit(user)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(user.id)}
                      disabled={deleteLoading === user.id}
                    >
                      {deleteLoading === user.id ? "Deleting..." : "Delete"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {users.length > 0 && (
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-neutral-500">Page {page}</p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={users.length < 20}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create User Dialog */}
      <FormDialog
        triggerLabel="Add User"
        title="Create New User"
        description="Add a new user to the system"
        onSubmit={handleCreate}
        submitLabel="Create User"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <Input
              value={createName}
              onChange={(e) => setCreateName(e.target.value)}
              placeholder="Enter name"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <Input
              type="email"
              value={createEmail}
              onChange={(e) => setCreateEmail(e.target.value)}
              placeholder="Enter email"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <Input
              type="password"
              value={createPassword}
              onChange={(e) => setCreatePassword(e.target.value)}
              placeholder="Enter password (min 6 characters)"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Role</label>
            <Select
              value={createRole}
              onChange={(e) =>
                setCreateRole(e.target.value as (typeof USER_ROLES)[number])
              }
              required
            >
              {USER_ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </FormDialog>

      {/* Edit User Dialog */}
      <FormDialog
        triggerLabel="Edit User"
        title="Edit User"
        description="Update user information"
        onSubmit={handleEdit}
        submitLabel="Save Changes"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Enter name"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <Input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              placeholder="Enter email"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              New Password (leave blank to keep current)
            </label>
            <Input
              type="password"
              value={editPassword}
              onChange={(e) => setEditPassword(e.target.value)}
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Role</label>
            <Select
              value={editRole}
              onChange={(e) =>
                setEditRole(e.target.value as (typeof USER_ROLES)[number])
              }
            >
              {USER_ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </FormDialog>
    </div>
  );
}
