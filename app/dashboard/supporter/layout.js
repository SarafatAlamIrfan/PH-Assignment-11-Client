import RoleGate from "@/components/dashboard/RoleGate";

export default function SupporterLayout({ children }) {
  return <RoleGate role="supporter">{children}</RoleGate>;
}
