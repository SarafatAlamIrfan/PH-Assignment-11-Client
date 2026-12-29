import RoleGate from "@/components/dashboard/RoleGate";

export default function AdminLayout({ children }) {
  return <RoleGate role="admin">{children}</RoleGate>;
}
