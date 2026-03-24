"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      className="win95-btn"
      style={{ fontSize: "0.85rem", padding: "5px 14px" }}
      onClick={() => signOut({ callbackUrl: "/" })}
    >
      🚪 Sign Out
    </button>
  );
}
