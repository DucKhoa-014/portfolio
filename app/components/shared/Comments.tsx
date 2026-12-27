"use client";

import { useAppTheme } from "@/app/providers";
import Giscus from "@giscus/react";
import { giscusRepoId, giscusCategoryId } from "@/lib/env.api";

export default function Comments() {
  const { theme } = useAppTheme();
  const giscusTheme = theme === "light" ? "light" : "transparent_dark";

  if (!giscusRepoId) return null;

  return (
    <Giscus
      id="comments"
      repo="DucKhoa-014/portfolio"
      repoId={giscusRepoId}
      category="Announcements"
      categoryId={giscusCategoryId}
      mapping="title"
      term="Comments"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="bottom"
      theme={giscusTheme}
      lang="en"
      loading="lazy"
    />
  );
}
