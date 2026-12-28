import Image from "next/image";
import { Metadata } from "next";
import { profileQuery } from "@/lib/sanity.query";
import type { ProfileType } from "@/types";
import { PortableText } from "@portabletext/react";
import { BiEnvelope, BiLinkExternal, BiSolidDownload } from "react-icons/bi";
import { CustomPortableText } from "../components/shared/CustomPortableText";
import Heroes from "../components/pages/Heroes";
import Usage from "../components/pages/Usage";
import { Slide } from "../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";

export const metadata: Metadata = {
  title: "About | Ngo Duc Khoa",
  metadataBase: new URL("http://localhost:3000/about"),
  description:
    "Learn more about Ngo Duc Khoa's background, experience, education, research, and analytical toolkit.",
  openGraph: {
    title: "About | Ngo Duc Khoa",
    url: "http://localhost:3000/about",
    description:
      "Learn more about Ngo Duc Khoa's background, experience, education, research, and analytical toolkit.",
    images: "/khoa-profile.png",
  },
};

export default async function About() {
  const profile: ProfileType = await sanityFetch({
    query: profileQuery,
    tags: ["profile"],
  });

  return (
    <main className="relative lg:max-w-7xl mx-auto max-w-3xl md:px-16 px-6">
      <div key={profile?._id}>
        <section className="relative grid lg:grid-cols-custom grid-cols-1 gap-x-6 justify-items-center">
          <div className="order-2 lg:order-none">
            <Slide>
              <h1 className="font-incognito font-semibold tracking-tight sm:text-5xl text-3xl lg:leading-tight basis-1/2 mb-8">
                I&apos;m {profile?.fullName ?? "Ngo Duc Khoa"}. I live in{" "}
                {profile?.location ?? "Ho Chi Minh City, Vietnam"}.
              </h1>

              <div className="dark:text-zinc-400 text-zinc-600 leading-relaxed">
                {profile?.fullBio ? (
                  <PortableText
                    value={profile?.fullBio}
                    components={CustomPortableText}
                  />
                ) : (
                  "Background information will show up here"
                )}
              </div>
            </Slide>
          </div>

          <aside className="flex flex-col lg:justify-self-center justify-self-start gap-y-8 lg:order-1 order-none mb-12">
            <Slide delay={0.1}>
              <div className="sticky top-10">
                {profile?.profileImage.image ? (
                  <Image
                    className="rounded-2xl mb-4 object-cover max-h-96 min-h-96 bg-top border dark:border-zinc-800 border-zinc-200"
                    src={profile?.profileImage.image}
                    width={400}
                    height={400}
                    quality={100}
                    alt={profile?.profileImage.alt}
                    priority
                  />
                ) : (
                  <div className="h-96 w-[400px] bg-zinc-500 mb-4"></div>
                )}

                <div className="flex flex-col text-center gap-y-4">
                  <div className="flex items-center gap-x-3">
                    <a
                      href={profile?.resumeURL || "/Duc%20Khoa%20Ngo%20-%20CV.pdf"}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-center text-center gap-x-2 basis-[85%] dark:bg-primary-bg bg-zinc-100 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 rounded-md py-2 text-lg font-incognito font-semibold"
                    >
                      View R&eacute;sum&eacute; <BiLinkExternal className="text-base" />
                    </a>
                    <a
                      href={profile?.resumeURL || "/Duc%20Khoa%20Ngo%20-%20CV.pdf"}
                      download="Duc Khoa Ngo - CV.pdf"
                      className="flex items-center justify-center text-center dark:text-primary-color text-secondary-color hover:underline basis-[15%] dark:bg-primary-bg bg-zinc-100 border border-transparent dark:hover:border-zinc-700 hover:border-zinc-200 rounded-md py-3 text-lg"
                      title="Download Résumé"
                      aria-label="Download Résumé"
                    >
                      <BiSolidDownload
                        className="text-lg"
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  <a
                    href={`mailto:${profile?.email}`}
                    className="flex items-center gap-x-2 hover:text-primary-color"
                  >
                    <BiEnvelope className="text-lg" />
                    {profile?.email ?? "duckhoa014@gmail.com"}
                  </a>
                </div>
              </div>
            </Slide>
          </aside>
        </section>
        <Slide delay={0.14}>
          <Usage />
        </Slide>
        <Heroes />
      </div>
    </main>
  );
}
