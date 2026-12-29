import CampaignDetails from "./CampaignDetails";

export const metadata = { title: "Campaign details" };

export default async function CampaignPage({ params }) {
  const { id } = await params;
  return <CampaignDetails id={id} />;
}
