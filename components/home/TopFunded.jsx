"use client";

import Link from "next/link";
import { motion } from "motion/react";
import useApi from "@/lib/useApi";
import CampaignCard from "@/components/campaign/CampaignCard";
import CardSkeleton from "@/components/campaign/CardSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import SectionTitle from "./SectionTitle";

// top 6 campaigns by credits raised
export default function TopFunded() {
  const { data, loading } = useApi("/campaigns/top");

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionTitle
        title="Top funded campaigns"
        text="The campaigns our community has backed the most so far."
      >
        <Link href="/campaigns" className="btn btn-outline btn-sm">
          See all campaigns
        </Link>
      </SectionTitle>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <CardSkeleton count={6} />
        ) : data?.length ? (
          data.map((campaign, index) => (
            <motion.div
              key={campaign._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
            >
              <CampaignCard campaign={campaign} compact />
            </motion.div>
          ))
        ) : (
          <div className="sm:col-span-2 lg:col-span-3">
            <EmptyState
              title="No funded campaigns yet"
              text="Approved campaigns with contributions will appear here."
            />
          </div>
        )}
      </div>
    </section>
  );
}
