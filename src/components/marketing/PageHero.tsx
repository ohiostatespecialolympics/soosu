import type { ReactNode } from "react";

type PageOpenerProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
};

/** Modern type-led page opener — no photo chrome. */
export const PageOpener = ({ eyebrow, title, subtitle, actions }: PageOpenerProps) => {
  return (
    <section className="px-5 sm:px-8 md:px-12 pt-16 sm:pt-24 pb-12 sm:pb-16 bg-background border-b border-foreground/8">
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="font-montserrat text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-primary mb-5">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-[2.5rem] sm:text-5xl md:text-6xl font-medium leading-[1.08] tracking-[-0.02em] text-foreground whitespace-pre-line">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 font-montserrat text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl whitespace-pre-line">
            {subtitle}
          </p>
        )}
        {actions && (
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">{actions}</div>
        )}
      </div>
    </section>
  );
};

type PhotoHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt?: string;
  imagePosition?: string;
  actions?: ReactNode;
};

/** Reserved for Home-adjacent / event pages where the image is the story (e.g. Polar Plunge). */
export const PhotoHero = ({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt = "",
  imagePosition = "center",
  actions,
}: PhotoHeroProps) => {
  return (
    <section className="relative -mt-16 min-h-[72vh] sm:min-h-[85vh] flex items-end overflow-hidden bg-black text-white">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover scale-105 animate-ken-burns"
        style={{ objectPosition: imagePosition }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.28) 100%)",
        }}
      />
      <div className="absolute inset-0 opacity-[0.16] mix-blend-overlay pointer-events-none film-grain" />

      <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 pb-12 sm:pb-16 pt-28">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="font-montserrat text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-white/70 mb-5">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-[2.35rem] sm:text-5xl md:text-6xl font-medium leading-[1.08] tracking-[-0.02em] whitespace-pre-line">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 font-montserrat text-base sm:text-lg text-white/75 leading-relaxed max-w-xl whitespace-pre-line">
              {subtitle}
            </p>
          )}
          {actions && (
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">{actions}</div>
          )}
        </div>
      </div>
    </section>
  );
};

/** Full-bleed photo as a story beat — no text overlay. */
export const StoryPhoto = ({
  src,
  alt,
  position = "center",
  credit,
}: {
  src: string;
  alt: string;
  position?: string;
  credit?: string;
}) => {
  return (
    <figure className="relative">
      <div className="relative min-h-[48vh] sm:min-h-[62vh] overflow-hidden bg-foreground">
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      {credit && (
        <figcaption className="px-5 sm:px-8 md:px-12 py-3 font-montserrat text-[11px] tracking-wide text-muted-foreground/70">
          {credit}
        </figcaption>
      )}
    </figure>
  );
};

/** @deprecated Prefer PageOpener or PhotoHero */
export const PageHero = PageOpener;
