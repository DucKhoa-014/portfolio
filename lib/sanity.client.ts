import "server-only";
import type { QueryParams } from "next-sanity";
import {
  heroesData,
  jobsData,
  postsData,
  profileData,
  projectsData,
} from "@/app/data/portfolio";

export async function sanityFetch<QueryResponse>({
  query,
  qParams = {},
}: {
  query: string;
  qParams?: QueryParams;
  tags: string[];
}): Promise<QueryResponse> {
  if (query.includes('_type == "profile"')) {
    return profileData as unknown as QueryResponse;
  }
  if (query.includes('_type == "job"')) {
    return jobsData as unknown as QueryResponse;
  }
  if (query.includes('_type == "project" && slug.current == $slug')) {
    const found = projectsData.find((p) => p.slug === qParams?.slug);
    return (found || null) as unknown as QueryResponse;
  }
  if (query.includes('_type == "project"')) {
    return projectsData as unknown as QueryResponse;
  }
  if (query.includes('_type == "Post" && slug.current == $slug')) {
    const found = postsData.find((p) => p.slug === qParams?.slug);
    return (found || null) as unknown as QueryResponse;
  }
  if (query.includes('_type == "Post" && featured == true')) {
    return postsData.filter((p) => p.featured) as unknown as QueryResponse;
  }
  if (query.includes('_type == "Post"')) {
    return postsData as unknown as QueryResponse;
  }
  if (query.includes('_type == "heroe"')) {
    return heroesData as unknown as QueryResponse;
  }
  return [] as unknown as QueryResponse;
}
