type faviconType = {
  domain: string;
  alt: string;
};

export default function Favicon(_props: faviconType) {
  return (
    <span
      aria-hidden="true"
      className="inline-block w-2 h-2 rounded-sm bg-secondary-color dark:bg-primary-color mr-2 flex-shrink-0"
    />
  );
}
