import { Metadata } from "next";
import PageHeading from "@/app/components/shared/PageHeading";
import { Slide } from "@/app/animation/Slide";
import ContactClient from "@/app/components/pages/ContactClient";

export const metadata: Metadata = {
  title: "Contact | Ngo Duc Khoa",
  metadataBase: new URL("http://localhost:3000/contact"),
  description:
    "Get in touch with Ngo Duc Khoa for Data Analyst and Business Analyst opportunities in Ho Chi Minh City and internationally.",
  openGraph: {
    title: "Contact | Ngo Duc Khoa",
    url: "http://localhost:3000/contact",
    description:
      "Get in touch with Ngo Duc Khoa for Data Analyst and Business Analyst opportunities.",
    images: "/khoa-profile.png",
  },
};

export default function ContactPage() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="Contact"
        description="I'm open to local and international Data Analyst and Business Analyst opportunities where clean analysis and business understanding can help teams make better decisions. I typically respond within 24 hours."
      />

      <Slide delay={0.1}>
        <ContactClient />
      </Slide>
    </main>
  );
}
