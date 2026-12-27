"use client";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-zinc-900 text-white min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-zinc-800/70 border border-zinc-700 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-2">Reloading Portfolio</h2>
          <p className="text-zinc-400 text-sm mb-5">
            {error?.message || "An outdated cached bundle was detected."}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bg-[#33E092] text-zinc-900 font-semibold px-5 py-2 rounded-md text-sm"
          >
            Reload Now
          </button>
        </div>
      </body>
    </html>
  );
}
