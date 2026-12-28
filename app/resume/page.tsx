import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Duc Khoa Ngo - CV",
  description: "Résumé / CV of Ngo Duc Khoa - Data & Business Analyst",
  icons: {
    icon: "/logo.png?v=3",
    shortcut: "/logo.png?v=3",
    apple: "/logo.png?v=3",
  },
};

export default function ResumePage() {
  return (
    <main className="fixed inset-0 w-screen h-screen bg-zinc-900">
      <iframe
        src="/Duc%20Khoa%20Ngo%20-%20CV.pdf"
        title="Duc Khoa Ngo - CV"
        className="w-full h-full border-0"
      />
    </main>
  );
}
