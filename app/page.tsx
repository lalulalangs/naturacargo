import Image from "next/image";

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-950">
        <Image
          src="/hero.webp"
          alt="Kapal kontainer NaturaCargo berlayar di laut terbuka"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-950/45"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 sm:px-10">
          <div className="mx-auto max-w-2xl text-center text-white">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              NaturaCargo
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              Pengiriman kargo laut terukur, aman, dan tepat waktu untuk rantai pasok global.
            </p>
            <a
              href="#layanan"
              className="mt-7 inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-slate-950 transition-colors hover:bg-slate-200"
            >
              Mulai Pengiriman
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
