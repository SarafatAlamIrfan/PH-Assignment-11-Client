import RoleGate from "@/components/dashboard/RoleGate";

export default function CreatorLayout({ children }) {
  return <RoleGate role="creator">{children}</RoleGate>;
}
