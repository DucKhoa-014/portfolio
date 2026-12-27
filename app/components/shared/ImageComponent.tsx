import Image from "next/image";
import { urlFor } from "@/lib/sanity.image";

type imageProp = {
  src: any;
  alt: string;
};

export default function ImageComponent({ src, alt }: imageProp) {
  return (
    <Image
      className="rounded-lg border dark:border-zinc-800 border-zinc-200 bg-white p-2 object-contain object-left-top aspect-auto duration-300"
      src={urlFor(src).url()}
      alt={alt || "Dashboard view"}
      loading="lazy"
      width={1440}
      height={826}
      quality={100}
      sizes="100vw"
    />
  );
}
