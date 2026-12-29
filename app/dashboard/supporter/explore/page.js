import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import CampaignBrowser from "@/components/campaign/CampaignBrowser";
import Loader from "@/components/ui/Loader";

export default function SupporterExplore() {
  return (
    <>
      <PageHeader
        title="Explore campaigns"
        text="Approved campaigns whose deadline has not passed yet."
      />
      <Suspense fallback={<Loader />}>
        <CampaignBrowser />
      </Suspense>
    </>
  );
}
