import Image from "next/image";
import duckImage from "@/public/searching-duck.gif";

type props = {
  title: string;
  description: string;
};

export default function NotFoundComponent({ title, description }: props) {
  return (
    <main className="min-h-[60vh] max-w-7xl mx-auto md:px-16 px-6">
      <header className="max-w-4xl">
        <Image
          width={80}
          height={80}
          src={duckImage}
          alt="Yellow duck searching"
        />
        <h1 className="font-incognito font-black tracking-tight sm:text-6xl text-3xl lg:leading-[3.7rem] leading-tight mt-6 mb-3">
          {title}
        </h1>
        <p className="max-w-2xl text-base dark:text-zinc-400 text-zinc-600 leading-relaxed mb-8">
          {description}
        </p>
        <a
          href="/"
          className="inline-flex items-center dark:bg-primary-bg bg-zinc-100 border dark:border-zinc-800 border-zinc-200 hover:dark:border-zinc-700 hover:border-zinc-300 rounded-md px-5 py-2.5 font-incognito font-semibold duration-200"
        >
          Return Home
        </a>
      </header>
    </main>
  );
}
