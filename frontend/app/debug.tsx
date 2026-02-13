// frontend/app/debug.tsx (temporary file)
"use client";

import { useEffect, useState } from "react";

export default function DebugPage() {
  const [hasMetaMask, setHasMetaMask] = useState(false);

  useEffect(() => {
    // Check if MetaMask is installed
    if (typeof window !== 'undefined' && window.ethereum) {
      setHasMetaMask(true);
      console.log("MetaMask detected:", window.ethereum);
    } else {
      console.log("No MetaMask detected");
    }
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Debug Info</h1>
      <p>MetaMask installed: {hasMetaMask ? "✅ Yes" : "❌ No"}</p>
      {!hasMetaMask && (
        <p className="text-red-600 mt-4">
          Please install MetaMask:{" "}
          <a href="https://metamask.io/download/" className="underline" target="_blank">
            Download MetaMask
          </a>
        </p>
      )}
    </div>
  );
}