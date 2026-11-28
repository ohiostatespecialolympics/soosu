import { Link } from "react-router-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useContent } from "@/hooks/useContent";

const Reveal = ({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

const Home = () => {
  const brand = useContent("home.hero.brand", "Special Olympics at Ohio State");
  const headline = useContent(
    "home.hero.headline",
    "Too many athletes never get asked to play."
  );
  const subtext = useContent(
    "home.hero.subtext",
    "We're the Buckeye students who show up anyway — at practice, at competition, and in the quiet weeks in between."
  );
  const ctaPrimary = useContent("home.hero.cta_primary", "Get involved");

  const whyTitle = useContent(
    "home.why.title",
    "Sports are where a lot of us learn who we are."
  );
  const whyBody = useContent(
    "home.why.body",
    "You learn how to try in front of other people. How to lose without disappearing. How to be part of something that asks something of you.\n\nFor people with intellectual disabilities, that door still gets closed — not because they can't compete, but because nobody put them on a team."
  );

  const chapterTitle = useContent(
    "home.chapter.title",
    "So we built the team."
  );
  const chapterBody = useContent(
    "home.chapter.body",
    "Special Olympics at OSU is a student chapter of Special Olympics Ohio. We don't run a one-day pep rally and call it inclusion. We spend the year at practices and competitions with athletes in Columbus — coaching, cheering, riding the bus, packing up equipment, and coming back the next week."
  );

  const sceneTitle = useContent(
    "home.scene.title",
    "What a season actually looks like"
  );
  const sceneBody = useContent(
    "home.scene.body",
    "Some nights it's bowling alleys and basketball gyms. Some weekends it's track meets and award ceremonies that go long. In between, it's text threads about rides, last-minute volunteers, and athletes who remember your name.\n\nThat's the work. It's not glamorous. It's better than glamorous."
  );

  const plungeTitle = useContent("home.plunge.title", "And once a year, we jump in freezing water.");
  const plungeBody = useContent(
    "home.plunge.body",
    "Polar Plunge is our biggest fundraiser — hundreds of Buckeyes diving into the RPAC pool so athletes can keep training. It's loud, a little ridiculous, and it pays for real seasons."
  );
  const plungeCta = useContent("home.plunge.cta", "See Polar Plunge");

  const joinTitle = useContent(
    "home.join.title",
    "If you can give a few hours, we need you."
  );
  const joinBody = useContent(
    "home.join.body",
    "You don't need a coaching certificate. You need to show up. Athletes, volunteers, sponsors — the chapter only works if people decide it matters enough to put on the calendar."
  );
  const joinCta = useContent("home.join.cta", "Join us");

  const volunteers = useContent("home.stats.volunteers", "150+");
  const athletes = useContent("home.stats.athletes", "300+");
  const raised = useContent("home.stats.raised", "$50K+");

  return (
    <div className="min-h-screen bg-background">
      {/* ── CINEMATIC HERO ── */}
      <section className="relative -mt-16 min-h-[100svh] flex items-end overflow-hidden bg-black text-white">
        <div className="absolute inset-0">
          <img
            src="/hero-so.jpg"
            alt="Special Olympics Ohio athlete sprinting at the USA Games"
            className="h-full w-full object-cover object-[center_20%] scale-105 animate-ken-burns"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 42%, rgba(0,0,0,0.25) 70%, rgba(0,0,0,0.35) 100%)",
            }}
          />
          <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay pointer-events-none film-grain" />
        </div>

        <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 pb-14 sm:pb-20 pt-32">
          <div className="max-w-3xl">
            <p
              className="font-montserrat text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-white/70 mb-5 opacity-0 animate-hero-fade"
              style={{ animationDelay: "0.2s" }}
            >
              {brand}
            </p>

            <h1
              className="font-display text-[2.35rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-white max-w-2xl opacity-0 animate-hero-fade"
              style={{ animationDelay: "0.45s" }}
            >
              {headline}
            </h1>

            <p
              className="mt-6 font-montserrat text-base sm:text-lg text-white/75 leading-relaxed max-w-xl opacity-0 animate-hero-fade"
              style={{ animationDelay: "0.7s" }}
            >
              {subtext}
            </p>

            <div
              className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 opacity-0 animate-hero-fade"
              style={{ animationDelay: "0.95s" }}
            >
              <Link
                to="/get-involved"
                className="inline-flex items-center justify-center bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white transition-colors hover:bg-primary/90"
              >
                {ctaPrimary}
              </Link>
              <a
                href="#story"
                className="font-montserrat text-sm text-white/70 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white/70 transition-colors"
              >
                Read the story
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY ── */}
      <section id="story" className="px-5 sm:px-8 md:px-12 py-24 sm:py-32 bg-background">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.15] tracking-[-0.02em] text-foreground mb-8">
              {whyTitle}
            </h2>
            <div className="space-y-5 font-montserrat text-lg sm:text-xl text-muted-foreground leading-[1.7] whitespace-pre-line">
              {whyBody}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CHAPTER ── */}
      <section className="relative px-5 sm:px-8 md:px-12 py-24 sm:py-28 bg-foreground text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay pointer-events-none film-grain" />
        <div className="relative mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.15] tracking-[-0.02em] mb-8">
              {chapterTitle}
            </h2>
            <p className="font-montserrat text-lg sm:text-xl text-primary-foreground/75 leading-[1.7] whitespace-pre-line">
              {chapterBody}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-16 grid grid-cols-3 gap-6 border-t border-white/15 pt-10">
              {[
                { value: volunteers, label: "volunteers" },
                { value: athletes, label: "athletes" },
                { value: raised, label: "raised through Plunge" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="mt-2 font-montserrat text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/50">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SEASON SCENE ── */}
      <section className="bg-background">
        <div className="relative min-h-[55vh] sm:min-h-[70vh] overflow-hidden">
          <img
            src="/scene-so.jpg"
            alt="Special Olympics Ohio basketball team in a huddle at the USA Games"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
        </div>

        <div className="px-5 sm:px-8 md:px-12 py-20 sm:py-28">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.15] tracking-[-0.02em] mb-8">
                {sceneTitle}
              </h2>
              <div className="space-y-5 font-montserrat text-lg sm:text-xl text-muted-foreground leading-[1.7] whitespace-pre-line">
                {sceneBody}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── POLAR PLUNGE ── */}
      <section className="bg-primary text-primary-foreground">
        <div className="relative min-h-[48vh] sm:min-h-[58vh] overflow-hidden">
          <img
            src="/plunge-so.jpg"
            alt="Volunteers at a Special Olympics Ohio Polar Plunge, including Buckeyes on the towel line"
            className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 bg-primary/55 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-black/20" />
        </div>
        <div className="px-5 sm:px-8 md:px-12 py-20 sm:py-24">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.15] tracking-[-0.02em] mb-8">
                {plungeTitle}
              </h2>
              <p className="font-montserrat text-lg sm:text-xl text-primary-foreground/90 leading-[1.7] mb-10 whitespace-pre-line">
                {plungeBody}
              </p>
              <Link
                to="/polar-plunge"
                className="inline-flex font-montserrat text-sm font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
              >
                {plungeCta}
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── JOIN ── */}
      <section className="px-5 sm:px-8 md:px-12 py-24 sm:py-32 bg-background">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.15] tracking-[-0.02em] mb-8">
              {joinTitle}
            </h2>
            <p className="font-montserrat text-lg sm:text-xl text-muted-foreground leading-[1.7] mb-10 whitespace-pre-line">
              {joinBody}
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/get-involved"
                className="inline-flex items-center justify-center bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white transition-colors hover:bg-primary/90"
              >
                {joinCta}
              </Link>
              <Link
                to="/about"
                className="font-montserrat text-sm text-foreground/70 underline underline-offset-4 decoration-foreground/25 hover:text-foreground hover:decoration-foreground/60 transition-colors"
              >
                More about the chapter
              </Link>
            </div>
          </Reveal>
          <p className="mt-16 font-montserrat text-[11px] tracking-wide text-muted-foreground/70">
            Photos from Special Olympics Ohio / USA Games via{" "}
            <a
              href="https://www.flickr.com/photos/soohio/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              flickr.com/photos/soohio
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
