import {
  FiHome, FiCompass, FiHeart, FiShoppingBag, FiFileText, FiPlusSquare, FiLayers,
  FiDollarSign, FiUsers, FiGrid, FiCreditCard, FiFlag,
} from "react-icons/fi";

// sidebar links for every role (from the assignment table)
export const dashboardNav = {
  supporter: [
    { href: "/dashboard/supporter", label: "Home", icon: FiHome },
    { href: "/dashboard/supporter/explore", label: "Explore Campaigns", icon: FiCompass },
    { href: "/dashboard/supporter/contributions", label: "My Contributions", icon: FiHeart },
    { href: "/dashboard/supporter/purchase", label: "Purchase Credit", icon: FiShoppingBag },
    { href: "/dashboard/supporter/payments", label: "Payment History", icon: FiFileText },
  ],
  creator: [
    { href: "/dashboard/creator", label: "Home", icon: FiHome },
    { href: "/dashboard/creator/add-campaign", label: "Add New Campaign", icon: FiPlusSquare },
    { href: "/dashboard/creator/campaigns", label: "My Campaigns", icon: FiLayers },
    { href: "/dashboard/creator/withdrawals", label: "Withdrawals", icon: FiDollarSign },
    { href: "/dashboard/creator/payments", label: "Payment History", icon: FiFileText },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Home", icon: FiHome },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: FiUsers },
    { href: "/dashboard/admin/campaigns", label: "Manage Campaigns", icon: FiGrid },
    { href: "/dashboard/admin/withdrawals", label: "Withdrawal Requests", icon: FiCreditCard },
    { href: "/dashboard/admin/reports", label: "Reports", icon: FiFlag },
  ],
};
