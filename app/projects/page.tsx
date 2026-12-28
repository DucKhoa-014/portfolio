import { Metadata } from "next";
import { projectsQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";
import EmptyState from "../components/shared/EmptyState";
import { Slide } from "../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import PageHeading from "../components/shared/PageHeading";
import ThemeIcon from "../components/shared/ThemeIcon";

export const metadata: Metadata = {
  title: "Projects | Ngo Duc Khoa",
  metadataBase: new URL("http://localhost:3000/projects"),
  description: "Explore data analysis and business analysis projects by Ngo Duc Khoa",
  openGraph: {
    title: "Projects | Ngo Duc Khoa",
    url: "http://localhost:3000/projects",
    description: "Explore data analysis and business analysis projects by Ngo Duc Khoa",
    images: "/dashboards/case2-executive.jpg",
  },
};

export default async function Project() {
  const projects: ProjectType[] = await sanityFetch({
    query: projectsQuery,
    tags: ["project"],
  });

  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="Projects"
        description="Selected end-to-end data analysis, Power BI reporting, and business analysis case studies. Click any project to inspect its dashboard views, analytical findings, practical recommendations, and GitHub repository."
      />

      <Slide delay={0.1}>
        {projects.length > 0 ? (
          <section className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mb-12">
            {projects.map((project) => (
              <a
                href={`/projects/${project.slug}`}
                key={project._id}
                className="flex items-center gap-x-4 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 hover:dark:border-zinc-700 hover:border-zinc-300 p-4 rounded-lg duration-200"
              >
                {project.logo ? (
                  <div className="grid place-items-center dark:bg-zinc-800 bg-zinc-100 rounded-md w-[60px] h-[60px] flex-shrink-0 dark:text-primary-color text-tertiary-color transition-colors duration-200">
                    <ThemeIcon logo={project.logo} className="w-9 h-9" />
                  </div>
                ) : (
                  <div className="grid place-items-center dark:bg-zinc-800 bg-zinc-100 rounded-md w-[60px] h-[60px] flex-shrink-0 text-3xl transition-colors duration-200">
                    📊
                  </div>
                )}
                <div>
                  <h2 className="text-lg tracking-wide mb-1">{project.name}</h2>
                  <div className="text-sm dark:text-zinc-400 text-zinc-600">
                    {project.tagline}
                  </div>
                </div>
              </a>
            ))}
          </section>
        ) : (
          <EmptyState value="Projects" />
        )}
      </Slide>
    </main>
  );
}
