"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import useApi from "@/lib/useApi";
import { formatNumber } from "@/lib/utils";

// counts up from 0 the first time the number scrolls into view
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{formatNumber(shown)}</span>;
}

export default function ImpactNumbers() {
  const { data } = useApi("/campaigns/impact");

  const stats = [
    { label: "Credits raised for campaigns", value: data?.creditsRaised || 0 },
    { label: "Campaigns live or finished", value: data?.campaigns || 0 },
    { label: "Reached their full goal", value: data?.fullyFunded || 0 },
    { label: "Supporters on Ekota", value: data?.supporters || 0 },
  ];

  return (
    <section className="bg-jade text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="max-w-xl font-display text-2xl font-semibold sm:text-3xl">
          Platform impact in numbers
        </h2>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-l-2 border-marigold pl-4">
              <dd className="font-display text-3xl font-semibold sm:text-4xl">
                <CountUp value={stat.value} />
              </dd>
              <dt className="mt-2 text-sm text-white/75">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
