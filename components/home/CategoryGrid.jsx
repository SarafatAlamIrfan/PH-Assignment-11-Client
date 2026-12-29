"use client";

import Link from "next/link";
import {
  FiBookOpen, FiCpu, FiFeather, FiHeart, FiAlertTriangle, FiUsers, FiSun, FiCoffee,
} from "react-icons/fi";
import useApi from "@/lib/useApi";
import SectionTitle from "./SectionTitle";

const icons = {
  Technology: FiCpu,
  Health: FiHeart,
  Education: FiBookOpen,
  Community: FiUsers,
  Environment: FiSun,
  Art: FiFeather,
  Food: FiCoffee,
  Emergency: FiAlertTriangle,
};

export default function CategoryGrid() {
  const { data } = useApi("/campaigns/categories");
  const list = data || Object.keys(icons).map((name) => ({ name, count: null }));

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionTitle
        title="Explore by category"
        text="Find the kind of change you care about most."
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {list.map(({ name, count }) => {
          const Icon = icons[name] || FiUsers;
          return (
            <Link
              key={name}
              href={`/campaigns?category=${encodeURIComponent(name)}`}
              className="group flex items-center gap-3 rounded-box border border-mist bg-white p-4 transition-colors hover:border-jade"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-jade/10 text-jade transition-colors group-hover:bg-jade group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-ink">{name}</span>
                <span className="text-xs text-ink/55">
                  {count === null ? "Open campaigns" : `${count} open ${count === 1 ? "campaign" : "campaigns"}`}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
