import AuthShell from "@/components/forms/AuthShell";
import RegisterForm from "./RegisterForm";

export const metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      text="Supporters start with 50 credits, creators with 20. Credits are given once, on sign up."
      aside={
        <ul className="space-y-5">
          {[
            ["Supporter", "Discover campaigns, contribute credits and follow every approval."],
            ["Creator", "Launch campaigns, review contributions and withdraw what you raise."],
          ].map(([title, text]) => (
            <li key={title}>
              <p className="font-display text-xl font-semibold">{title}</p>
              <p className="mt-1 text-paper/70">{text}</p>
            </li>
          ))}
        </ul>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
