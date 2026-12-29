"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { FiSearch, FiSliders, FiCompass } from "react-icons/fi";
import useApi from "@/lib/useApi";
import useDebounce from "@/lib/useDebounce";
import CampaignCard from "./CampaignCard";
import CardSkeleton from "./CardSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import { CATEGORIES } from "@/lib/constants";

const SORTS = [
  ["newest", "Newest first"],
  ["deadline", "Ending soonest"],
  ["funded", "Most funded"],
  ["progress", "Closest to goal"],
  ["goal", "Smallest goal"],
];

const GOALS = [
  ["", "Any goal"],
  ["0-500", "Up to 500 credits"],
  ["500-2000", "500 to 2,000 credits"],
  ["2000-", "Over 2,000 credits"],
];

// search, filter and sort open campaigns - the state lives in the URL
export default function CampaignBrowser({ perPage = 9 }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [search, setSearch] = useState(params.get("search") || "");
  const debounced = useDebounce(search);
  const [showFilters, setShowFilters] = useState(false);

  const category = params.get("category") || "";
  const sort = params.get("sort") || "newest";
  const goal = params.get("goal") || "";
  const ending = params.get("ending") || "";
  const page = Number(params.get("page")) || 1;
  const selected = category ? category.split(",") : [];

  function setParams(changes) {
    const next = new URLSearchParams(params.toString());
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    if (!("page" in changes)) next.delete("page");
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  }

  // update the URL when the typed search settles
  useEffect(() => {
    if (debounced !== (params.get("search") || "")) setParams({ search: debounced });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  // build the API query from the URL
  const q = new URLSearchParams({ page, limit: perPage, sort });
  if (params.get("search")) q.set("search", params.get("search"));
  if (category) q.set("category", category);
  if (ending) q.set("ending", ending);
  if (goal) {
    const [min, max] = goal.split("-");
    if (min) q.set("minGoal", min);
    if (max) q.set("maxGoal", max);
  }
  const query = `/campaigns?${q.toString()}`;

  const { data, loading } = useApi(query);

  function toggleCategory(name) {
    const next = selected.includes(name)
      ? selected.filter((c) => c !== name)
      : [...selected, name];
    setParams({ category: next.join(",") });
  }

  const activeFilters = selected.length + (goal ? 1 : 0) + (ending ? 1 : 0);

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="input input-bordered flex flex-1 items-center gap-2">
          <FiSearch className="text-ink/50" />
          <input
            type="search"
            className="grow"
            placeholder="Search by campaign, creator or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <div className="flex gap-2">
          <select
            className="select select-bordered"
            value={sort}
            onChange={(e) => setParams({ sort: e.target.value })}
            aria-label="Sort campaigns"
          >
            {SORTS.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          <button
            type="button"
            className={`btn ${showFilters || activeFilters ? "btn-primary" : "btn-outline"}`}
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
          >
            <FiSliders /> Filters {activeFilters > 0 && `(${activeFilters})`}
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="mt-3 grid gap-5 rounded-box border border-mist bg-paper/60 p-4 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="mb-2 text-sm font-semibold">Category</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleCategory(name)}
                  className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                    selected.includes(name)
                      ? "border-jade bg-jade text-white"
                      : "border-mist bg-white text-ink/75 hover:border-jade"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Funding goal</span>
            <select
              className="select select-bordered select-sm w-full"
              value={goal}
              onChange={(e) => setParams({ goal: e.target.value })}
            >
              {GOALS.map(([value, label]) => (
                <option key={label} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <div>
            <span className="mb-2 block text-sm font-semibold">Deadline</span>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="checkbox checkbox-primary checkbox-sm"
                checked={ending === "week"}
                onChange={(e) => setParams({ ending: e.target.checked ? "week" : "" })}
              />
              Ending within 7 days
            </label>
            {activeFilters > 0 && (
              <button
                type="button"
                className="mt-3 text-sm font-semibold text-clay hover:underline"
                onClick={() => setParams({ category: "", goal: "", ending: "" })}
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      )}

      <p className="mt-5 text-sm text-ink/60">
        {loading ? "Searching..." : `${data?.total || 0} open campaigns`}
      </p>

      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <CardSkeleton count={perPage > 6 ? 6 : perPage} />
        ) : data?.campaigns?.length ? (
          data.campaigns.map((campaign) => <CampaignCard key={campaign._id} campaign={campaign} />)
        ) : (
          <div className="sm:col-span-2 lg:col-span-3">
            <EmptyState
              icon={FiCompass}
              title="No campaigns match"
              text="Try another search word or remove a filter."
            />
          </div>
        )}
      </div>

      <Pagination
        page={data?.page || page}
        totalPages={data?.totalPages}
        onChange={(p) => setParams({ page: String(p) })}
      />
    </div>
  );
}
