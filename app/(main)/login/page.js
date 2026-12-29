import { Suspense } from "react";
import AuthShell from "@/components/forms/AuthShell";
import LoginForm from "./LoginForm";

export const metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      text="Log in to contribute, follow your campaigns and check your credits."
      aside={
        <p className="font-display text-3xl font-semibold leading-tight">
          Every approved credit moves a project forward.
        </p>
      }
    >
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
