"use client";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="max-w-3xl mx-auto md:px-16 px-6 py-20">
      <div className="dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 rounded-lg p-8">
        <h2 className="font-incognito text-3xl font-semibold mb-3">
          Refreshing Page View
        </h2>
        <p className="dark:text-zinc-400 text-zinc-600 text-sm mb-6">
          {error?.message || "A temporary client state mismatch occurred."}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="dark:bg-primary-color bg-tertiary-color dark:text-zinc-900 text-white font-incognito font-semibold px-5 py-2 rounded-md"
          >
            Reload Page
          </button>
          <button
            type="button"
            onClick={() => reset()}
            className="dark:bg-zinc-800 bg-zinc-200 px-5 py-2 rounded-md text-sm"
          >
            Try Again
          </button>
        </div>
      </div>
    </main>
  );
}
