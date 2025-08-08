"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function LogoButton() {
  const router = useRouter();

  // Reset search state and go home
  const handleLogoClick = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("moviehub:resetSearch"));
    }
    router.push("/");
  };

  return (
    <button
      type="button"
      className="flex items-center space-x-2 focus:outline-none"
      onClick={handleLogoClick}
      aria-label="Go to homepage and reset search"
    >
      <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
        MovieHub
      </span>
    </button>
  );
}
