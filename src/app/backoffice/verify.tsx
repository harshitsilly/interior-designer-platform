"use client";
import { useEffect, useState } from "react";
import { verifyAccess } from "./actions";
export function Verify() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    const token = new URLSearchParams(location.hash.slice(1)).get(
      "access_token",
    );
    if (!token) return;
    history.replaceState(null, "", location.pathname);
    setStatus("Verifying your email…");
    verifyAccess(token)
      .then((ok) => {
        if (ok) location.replace("/backoffice");
        else setStatus("Access denied or link expired.");
      })
      .catch(() => setStatus("Could not verify. Request another link."));
  }, []);
  return <p role="status">{status}</p>;
}
