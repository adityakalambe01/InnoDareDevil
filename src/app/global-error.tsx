"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Keep the user-facing fallback generic while retaining the digest for diagnostics.
    console.error("Root application error", { digest: error.digest });
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#08080d",
          color: "#f6f4fb",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <main style={{ maxWidth: 440, padding: 24 }}>
          <p style={{ color: "#c4b5fd", fontSize: 12, letterSpacing: ".2em", textTransform: "uppercase" }}>
            Unexpected error
          </p>
          <h1 style={{ fontSize: 32, fontWeight: 500 }}>That didn’t go as planned.</h1>
          <p style={{ color: "#aaa7b7", lineHeight: 1.6 }}>
            Please try again. If the issue continues, come back in a little while.
          </p>
          <button
            onClick={() => reset()}
            style={{
              marginTop: 16,
              padding: "12px 20px",
              border: 0,
              borderRadius: 999,
              background: "linear-gradient(110deg, #c4b5fd, #8bdbff)",
              color: "#100b1d",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
