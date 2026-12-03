"use client";

import { useState } from "react";
import { CloseIcon } from "@/components/icons";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-black text-white">
      <div className="page-container relative py-2.5 text-center text-xs sm:text-sm">
        Sign up and get 20% off to your first order.{" "}
        <a href="#newsletter" className="font-medium underline">
          Sign Up Now
        </a>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Close announcement"
          className="absolute top-1/2 right-4 hidden -translate-y-1/2 sm:block"
        >
          <CloseIcon width={20} height={20} />
        </button>
      </div>
    </div>
  );
}
