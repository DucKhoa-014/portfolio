import { PortableText } from "@portabletext/react";
import { profileQuery } from "@/lib/sanity.query";
import type { ProfileType } from "@/types";
import { CustomPortableTextFavicon } from "../shared/CustomPortableTextFavicon";
import { sanityFetch } from "@/lib/sanity.client";

export default async function Usage() {
  const profile: ProfileType = await sanityFetch({
    query: profileQuery,
    tags: ["profile"],
  });

  return (
    <section className="max-w-2xl mt-20">
      <div className="mb-8">
        <h2 className="text-4xl mb-4 font-bold tracking-tight">
          Capabilities &amp; Toolkit
        </h2>
        <p className="dark:text-zinc-400 text-zinc-600 max-w-xl">
          Tools, analytical methods, and frameworks I use across data analysis,
          Power BI reporting, and business requirements engineering.
        </p>
      </div>
      <PortableText
        value={profile?.usage}
        components={CustomPortableTextFavicon}
      />
    </section>
  );
}
