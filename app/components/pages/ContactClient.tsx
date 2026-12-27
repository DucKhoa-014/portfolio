"use client";

import { useState } from "react";
import {
  BiCheck,
  BiCopy,
  BiEnvelope,
  BiLinkExternal,
  BiLogoGithub,
  BiLogoLinkedinSquare,
} from "react-icons/bi";

// Replace with your personal LinkedIn URL when ready
const LINKEDIN_URL = "https://www.linkedin.com";
const LINKEDIN_HANDLE = "LinkedIn Profile (Editable Placeholder)";

export default function ContactClient() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("duckhoa014@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:duckhoa014@gmail.com";
    }
  };

  return (
    <div className="max-w-2xl mb-16">
      {/* Left column: Direct contact cards */}
      <div className="flex flex-col gap-y-4">
        <h2 className="font-incognito text-2xl font-semibold tracking-tight mb-1">
          Direct Channels
        </h2>

        {/* Email Card */}
        <div className="flex items-center justify-between gap-x-4 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 hover:dark:border-zinc-700 hover:border-zinc-300 p-4 rounded-lg duration-200">
          <a
            href="mailto:duckhoa014@gmail.com"
            className="flex items-center gap-x-4 min-w-0"
          >
            <div className="grid place-items-center dark:bg-zinc-800 bg-zinc-100 rounded-md w-12 h-12 flex-shrink-0 dark:text-primary-color text-tertiary-color text-2xl">
              <BiEnvelope aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="font-incognito text-lg font-semibold tracking-wide">
                Email
              </h3>
              <p className="text-sm dark:text-zinc-400 text-zinc-600 truncate">
                duckhoa014@gmail.com
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="flex items-center gap-x-1.5 dark:bg-zinc-800 bg-zinc-100 border dark:border-zinc-700 border-zinc-200 hover:dark:border-primary-color hover:border-tertiary-color rounded-md px-3 py-1.5 text-xs font-medium duration-200 flex-shrink-0"
          >
            {copiedEmail ? (
              <>
                <BiCheck className="text-base dark:text-primary-color text-tertiary-color" />
                <span className="dark:text-primary-color text-tertiary-color">
                  Copied
                </span>
              </>
            ) : (
              <>
                <BiCopy className="text-sm" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* GitHub Card */}
        <a
          href="https://github.com/DucKhoa-014"
          target="_blank"
          rel="noreferrer noopener"
          className="flex items-center justify-between gap-x-4 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 hover:dark:border-zinc-700 hover:border-zinc-300 p-4 rounded-lg duration-200 group"
        >
          <div className="flex items-center gap-x-4">
            <div className="grid place-items-center dark:bg-zinc-800 bg-zinc-100 rounded-md w-12 h-12 flex-shrink-0 dark:text-primary-color text-tertiary-color text-2xl">
              <BiLogoGithub aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-incognito text-lg font-semibold tracking-wide">
                GitHub
              </h3>
              <p className="text-sm dark:text-zinc-400 text-zinc-600">
                github.com/DucKhoa-014
              </p>
            </div>
          </div>
          <BiLinkExternal className="text-lg text-zinc-400 group-hover:dark:text-primary-color group-hover:text-tertiary-color duration-200 flex-shrink-0" />
        </a>

        {/* LinkedIn Placeholder Card */}
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="flex items-center justify-between gap-x-4 dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-200 hover:dark:border-zinc-700 hover:border-zinc-300 p-4 rounded-lg duration-200 group"
        >
          <div className="flex items-center gap-x-4">
            <div className="grid place-items-center dark:bg-zinc-800 bg-zinc-100 rounded-md w-12 h-12 flex-shrink-0 dark:text-primary-color text-tertiary-color text-2xl">
              <BiLogoLinkedinSquare aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-incognito text-lg font-semibold tracking-wide">
                LinkedIn
              </h3>
              <p className="text-sm dark:text-zinc-400 text-zinc-600">
                {LINKEDIN_HANDLE}
              </p>
            </div>
          </div>
          <BiLinkExternal className="text-lg text-zinc-400 group-hover:dark:text-primary-color group-hover:text-tertiary-color duration-200 flex-shrink-0" />
        </a>
      </div>

    </div>
  );
}
