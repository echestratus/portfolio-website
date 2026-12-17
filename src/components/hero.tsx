import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Hero() {
  const { portrait } = siteConfig;

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-backdrop absolute inset-0 -z-10" />
      <div aria-hidden="true" className="accent-glow absolute inset-x-0 top-0 -z-10 h-[520px]" />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-16 lg:pt-24">
        <div className="grid gap-y-7 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-x-16 lg:gap-y-0">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Open to fullstack &amp; backend roles
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:mt-7 sm:text-6xl sm:text-balance lg:text-[4.25rem]">
              {siteConfig.name}
              <span className="mt-3 block text-muted">
                builds software that{" "}
                <span className="text-fg underline decoration-accent/40 decoration-2 underline-offset-[6px]">
                  does the work
                </span>
                .
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:mt-6 sm:text-base">
              I build fullstack web and backend systems for hotels, inventory,
              and recruitment. I also provide on-site IT support for hotel
              networks, computers, CCTV, and room access.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 sm:mt-8 sm:gap-3">
              <Link
                href="/projects/"
                prefetch={false}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-3.5 text-sm font-medium text-accent-contrast transition-colors hover:bg-accent-hover sm:px-5"
              >
                Explore projects
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <a
                href={siteConfig.resumeFile}
                download={siteConfig.resumeFileName}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-3.5 text-sm font-medium transition-colors hover:border-accent/50 sm:px-5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download resume
              </a>
              <a
                href={siteConfig.portfolioFile}
                download={siteConfig.portfolioFileName}
                className="inline-flex h-11 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-muted underline decoration-line-strong decoration-1 underline-offset-4 transition-colors hover:text-fg hover:decoration-accent/60"
              >
                Portfolio PDF
              </a>
            </div>
          </div>

          <figure className="w-full max-w-sm justify-self-center rounded-2xl border border-line bg-surface p-2.5 shadow-[var(--shadow)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <picture className="block aspect-square overflow-hidden rounded-xl bg-surface-2">
              <source
                type="image/webp"
                srcSet={`${portrait.smallSrc} 400w, ${portrait.src} ${portrait.width}w`}
                sizes="(min-width: 424px) 362px, calc(100vw - 62px)"
              />
              <Image
                src={portrait.src}
                alt={`Portrait of ${siteConfig.name}`}
                width={portrait.width}
                height={portrait.height}
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover object-[center_55%]"
              />
            </picture>
            <figcaption className="mt-1 flex items-center justify-between gap-3 px-2">
              <span className="text-sm font-medium leading-snug text-fg">
                {siteConfig.shortRole}
              </span>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                GitHub
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </figcaption>
          </figure>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted lg:col-start-1 lg:row-start-2 lg:mt-9 lg:self-start">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.location}
            </span>
            <span className="hidden h-3 w-px bg-line-strong sm:inline-block" aria-hidden="true" />
            <span className="font-mono">Available for freelance &amp; contract work</span>
          </div>
        </div>
      </div>
    </section>
  );
}
