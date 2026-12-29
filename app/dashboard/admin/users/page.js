"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiSearch, FiTrash2 } from "react-icons/fi";
import { api } from "@/lib/api";
import useApi from "@/lib/useApi";
import useDebounce from "@/lib/useDebounce";
import { useAuth } from "@/components/providers/AuthProvider";
import PageHeader from "@/components/ui/PageHeader";
import Loader from "@/components/ui/Loader";
import Avatar from "@/components/ui/Avatar";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import Panel from "@/components/dashboard/Panel";
import DataTable from "@/components/dashboard/DataTable";
import { formatNumber } from "@/lib/utils";

export default function ManageUsers() {
  const { user: me } = useAuth();
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [page, setPage] = useState(1);
  const debounced = useDebounce(search);
  const query = `/admin/users?page=${page}&limit=10${debounced ? `&search=${encodeURIComponent(debounced)}` : ""}${role ? `&role=${role}` : ""}`;
  const { data, loading, reload } = useApi(query);
  const [removing, setRemoving] = useState(null);
  const [busy, setBusy] = useState(false);

  async function changeRole(target, nextRole) {
    try {
      await api(`/admin/users/${target._id}/role`, { method: "PATCH", body: { role: nextRole } });
      toast.success(`${target.name} is now ${nextRole === "admin" ? "an admin" : `a ${nextRole}`}`);
      reload();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function confirmRemove() {
    setBusy(true);
    try {
      await api(`/admin/users/${removing._id}`, { method: "DELETE" });
      toast.success(`${removing.name} was removed`);
      setRemoving(null);
      reload();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Manage users" text="Change roles or remove accounts." />
      <Panel
        title={data ? `${data.total} users` : "Users"}
        action={
          <div className="flex flex-wrap gap-2">
            <label className="input input-bordered input-sm flex items-center gap-2">
              <FiSearch className="text-ink/50" />
              <input type="search" placeholder="Name or email" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
            </label>
            <select className="select select-bordered select-sm" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} aria-label="Filter by role">
              <option value="">All roles</option>
              <option value="supporter">Supporters</option>
              <option value="creator">Creators</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        }
      >
        {loading && !data ? (
          <Loader />
        ) : (
          <DataTable head={["User", "Email", "Photo URL", "Role", "Credits", "Remove"]}>
            {data?.users.map((u) => {
              const isMe = u._id === me._id;
              return (
                <tr key={u._id}>
                  <td className="whitespace-nowrap">
                    <span className="flex items-center gap-2">
                      <Avatar src={u.photo} name={u.name} size="h-8 w-8" />
                      <span className="font-semibold">{u.name}{isMe && <span className="ml-1 text-xs text-ink/50">(you)</span>}</span>
                    </span>
                  </td>
                  <td>{u.email}</td>
                  <td className="max-w-44 truncate text-xs text-ink/55">{u.photo || "-"}</td>
                  <td>
                    <select
                      className="select select-bordered select-xs"
                      value={u.role}
                      disabled={isMe}
                      onChange={(e) => changeRole(u, e.target.value)}
                      aria-label={`Role of ${u.name}`}
                    >
                      <option value="admin">Admin</option>
                      <option value="creator">Creator</option>
                      <option value="supporter">Supporter</option>
                    </select>
                  </td>
                  <td className="font-display">{formatNumber(u.credits)}</td>
                  <td>
                    <button className="btn btn-ghost btn-xs text-clay" disabled={isMe} onClick={() => setRemoving(u)}>
                      <FiTrash2 /> Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </DataTable>
        )}
        <div className="pb-4">
          <Pagination page={page} totalPages={data?.totalPages} onChange={setPage} />
        </div>
      </Panel>

      <ConfirmModal
        open={!!removing}
        danger
        busy={busy}
        title="Remove this user?"
        text={`${removing?.name} (${removing?.email}) will be deleted from the database.`}
        confirmLabel="Remove user"
        onConfirm={confirmRemove}
        onClose={() => setRemoving(null)}
      />
    </>
  );
}
