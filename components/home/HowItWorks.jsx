import { FiCheckCircle, FiCreditCard, FiEdit3, FiTrendingUp } from "react-icons/fi";
import SectionTitle from "./SectionTitle";

// a real sequence, so the steps are numbered
const steps = [
  {
    icon: FiEdit3,
    title: "A creator shares a campaign",
    text: "Story, goal, minimum contribution, deadline and the reward for supporters. Our team reviews it before it goes live.",
  },
  {
    icon: FiCreditCard,
    title: "Supporters contribute credits",
    text: "Everyone starts with free credits and can buy more: 10 credits for every dollar.",
  },
  {
    icon: FiCheckCircle,
    title: "The creator approves each contribution",
    text: "Approved credits join the campaign total. Rejected ones go straight back to the supporter.",
  },
  {
    icon: FiTrendingUp,
    title: "Raised credits become real money",
    text: "From 200 raised credits, creators withdraw $1 for every 20 credits through Stripe, bKash, Nagad or Rocket.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-paper py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle
          title="How Ekota works"
          text="Four steps from an idea to money in the creator's hand."
        />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="relative rounded-box bg-white p-6">
              <span className="font-display text-4xl font-semibold text-mist">{index + 1}</span>
              <Icon className="mt-3 h-6 w-6 text-jade" />
              <h3 className="mt-3 font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
