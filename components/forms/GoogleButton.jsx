"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import { dashboardHome } from "@/lib/utils";

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

// Google Identity Services button
// the ID token goes to our server, which creates the user once with the chosen role
export default function GoogleButton({ role = "supporter", redirectTo, text = "continue_with" }) {
  const { saveSession } = useAuth();
  const router = useRouter();
  const boxRef = useRef(null);
  const roleRef = useRef(role);
  const [ready, setReady] = useState(
    () => typeof window !== "undefined" && !!window.google?.accounts?.id
  );

  // the role can change after the button is drawn
  useEffect(() => {
    roleRef.current = role;
  }, [role]);

  useEffect(() => {
    if (!ready || !CLIENT_ID || !boxRef.current) return;

    window.google.accounts.id.initialize({
      client_id: CLIENT_ID,
      callback: async ({ credential }) => {
        try {
          const result = await api("/auth/google", {
            method: "POST",
            body: { credential, role: roleRef.current },
          });
          saveSession(result);
          toast.success(result.isNew ? "Welcome to Ekota!" : `Welcome back, ${result.user.name}`);
          router.push(redirectTo || dashboardHome(result.user.role));
        } catch (error) {
          toast.error(error.message);
        }
      },
    });

    boxRef.current.innerHTML = "";
    window.google.accounts.id.renderButton(boxRef.current, {
      theme: "outline",
      size: "large",
      shape: "pill",
      text,
      width: boxRef.current.offsetWidth || 320,
    });
  }, [ready, redirectTo, router, saveSession, text]);

  if (!CLIENT_ID) {
    return (
      <p className="rounded-lg bg-paper px-3 py-2 text-center text-xs text-ink/60">
        Google sign in is not configured.
      </p>
    );
  }

  return (
    <>
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onLoad={() => setReady(true)}
      />
      <div ref={boxRef} className="flex min-h-[44px] w-full justify-center" />
    </>
  );
}
