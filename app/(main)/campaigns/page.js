import { Suspense } from "react";
import CampaignBrowser from "@/components/campaign/CampaignBrowser";
import Loader from "@/components/ui/Loader";

export const metadata = { title: "Explore campaigns" };

export default function CampaignsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">Explore campaigns</h1>
      <p className="mt-2 max-w-2xl text-ink/65">
        Every campaign here is approved by our team and still open for contributions.
      </p>
      <div className="mt-8">
        <Suspense fallback={<Loader />}>
          <CampaignBrowser />
        </Suspense>
      </div>
    </section>
  );
}
