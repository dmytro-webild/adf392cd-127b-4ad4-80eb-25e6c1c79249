import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

export type GalleryPhoto = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

type GalleryGridCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  photos: GalleryPhoto[];
  ariaLabel?: string;
  className?: string;
};

export default function GalleryGridCards({
  tag = "Real Work & Driveway Sessions",
  title = "See What We Do",
  description = "Photos directly from our Google profile showing our mobile van setup, gentle baths, haircuts, and happy pets right at their homes.",
  photos,
  ariaLabel,
  className,
}: GalleryGridCardsProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        <div className="flex flex-col items-center gap-4 text-center">
          {tag && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={SPRING}
              className="flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground whitespace-nowrap"
            >
              <p>{tag}</p>
            </motion.div>
          )}
          <MakroTitle text={title} className="max-w-[14em] text-[length:var(--text-h1)] leading-[1.2] tracking-[-0.04em]" />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 72 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={SPRING}
              className="max-w-[36em] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]"
            >
              {description}
            </motion.p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <motion.article
              key={index}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ ...SPRING, delay: (index % 3) * 0.1 }}
              className="relative isolate flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-card p-[clamp(1rem,1.8vw,1.375rem)] text-card-foreground ring-1 ring-border/50 transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted">
                <Media
                  src={photo.imageSrc}
                  alt={photo.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="mt-4 flex flex-col gap-1.5">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.3] tracking-[-0.03em] font-semibold text-foreground [overflow-wrap:anywhere]">
                  {photo.title}
                </h3>
                <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]">
                  {photo.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
