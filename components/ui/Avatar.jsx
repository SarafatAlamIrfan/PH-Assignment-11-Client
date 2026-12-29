"use client";

import { useState } from "react";
import { initials } from "@/lib/utils";

// photo with a fallback to the user's initials
export default function Avatar({ src, name, size = "h-9 w-9", textSize = "text-xs" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        className={`${size} ${textSize} inline-flex shrink-0 items-center justify-center rounded-full bg-jade font-bold text-white`}
      >
        {initials(name) || "?"}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name || "User"}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${size} shrink-0 rounded-full object-cover`}
    />
  );
}
