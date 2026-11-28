import { Link } from "react-router-dom";
import { useContent } from "@/hooks/useContent";
import { PageOpener, StoryPhoto } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/marketing/Reveal";

const GetInvolved = () => {
  const title = useContent("getinvolved.title", "Get involved");
  const intro = useContent(
    "getinvolved.intro",
    "There isn't one right way to show up. Volunteer at practice. Compete as an athlete. Bring your company or club in as a partner. The chapter works because people decide it matters enough to put on the calendar."
  );
  const stTitle = useContent("getinvolved.students.title", "Students");
  const stDesc = useContent(
    "getinvolved.students.desc",
    "Help at practices and competitions, set up events, raise money, and become someone an athlete looks for when they walk in."
  );
  const atTitle = useContent("getinvolved.athletes.title", "Athletes");
  const atDesc = useContent(
    "getinvolved.athletes.desc",
    "Year-round training and competition for children and adults with intellectual disabilities. No prior sports experience required — and it's free to participate."
  );
  const ptTitle = useContent("getinvolved.partners.title", "Companies & clubs");
  const ptDesc = useContent(
    "getinvolved.partners.desc",
    "Co-host events, organize volunteer days, or sponsor a season. We build partnerships that put people next to athletes — not just logos on a flyer."
  );
  const tTitle = useContent("getinvolved.testimonials.title", "What it feels like");
  const t1q = useContent(
    "getinvolved.testimonial1.quote",
    "Special Olympics is such an incredible organization because it allows Ohio State students to connect with the Columbus community around us. Working with the athletes is an inspiring and heart-warming experience."
  );
  const t1a = useContent("getinvolved.testimonial1.attrib", "— Alex S., Sophomore Volunteer");
  const t2q = useContent(
    "getinvolved.testimonial2.quote",
    "Being part of this organization has taught me so much about inclusion, patience, and the power of community. I've made lifelong friends here."
  );
  const t2a = useContent("getinvolved.testimonial2.attrib", "— Marcus T., Senior Volunteer");

  const paths = [
    {
      title: stTitle,
      body: stDesc,
      details: [
        "Assist at sports practices and competitions",
        "Help with event setup and logistics",
        "Background check + short orientation (we'll walk you through it)",
        "Aim for a few events each semester",
      ],
      cta: { to: "/join", label: "Start volunteering", external: false },
    },
    {
      title: atTitle,
      body: atDesc,
      details: [
        "Training across multiple sports",
        "Competition opportunities throughout the year",
        "Coaching, mentorship, and a real team",
        "Open to children and adults with intellectual disabilities",
      ],
      cta: {
        to: "https://www.ccsoh.us/academics/special-ed/special-olympics",
        label: "Athlete info",
        external: true,
      },
    },
    {
      title: ptTitle,
      body: ptDesc,
      details: [
        "Co-host awareness or Unified events",
        "Organize group volunteer days",
        "Collaborate on fundraising",
        "Meaningful service for your members or employees",
      ],
      cta: { to: "/become-a-sponsor", label: "Partner with us", external: false },
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageOpener
        eyebrow="Join the chapter"
        title={title}
        subtitle={intro}
        actions={
          <Link
            to="/join"
            className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
          >
            Volunteer checklist
          </Link>
        }
      />

      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-0 divide-y divide-foreground/10">
          {paths.slice(0, 1).map((path) => (
            <Reveal key={path.title}>
              <div className="py-10 sm:py-12">
                <p className="font-montserrat text-[11px] uppercase tracking-[0.2em] text-primary mb-3">
                  01
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-4">
                  {path.title}
                </h2>
                <p className="font-montserrat text-lg text-muted-foreground leading-relaxed mb-6 max-w-2xl whitespace-pre-line">
                  {path.body}
                </p>
                <ul className="space-y-2 font-montserrat text-muted-foreground mb-8">
                  {path.details.map((d) => (
                    <li key={d} className="flex gap-3 items-start">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={path.cta.to}
                  className="inline-flex font-montserrat text-sm font-semibold text-foreground underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground/70 transition-colors"
                >
                  {path.cta.label}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <StoryPhoto
        src="/scene-so.jpg"
        alt="Special Olympics Ohio basketball team in a huddle"
        position="center 40%"
        credit="Special Olympics Ohio / USA Games"
      />

      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-0 divide-y divide-foreground/10">
          {paths.slice(1).map((path, i) => (
            <Reveal key={path.title} delay={i * 60}>
              <div className="py-10 sm:py-12">
                <p className="font-montserrat text-[11px] uppercase tracking-[0.2em] text-primary mb-3">
                  {String(i + 2).padStart(2, "0")}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-4">
                  {path.title}
                </h2>
                <p className="font-montserrat text-lg text-muted-foreground leading-relaxed mb-6 max-w-2xl whitespace-pre-line">
                  {path.body}
                </p>
                <ul className="space-y-2 font-montserrat text-muted-foreground mb-8">
                  {path.details.map((d) => (
                    <li key={d} className="flex gap-3 items-start">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                {path.cta.external ? (
                  <a
                    href={path.cta.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex font-montserrat text-sm font-semibold text-foreground underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground/70 transition-colors"
                  >
                    {path.cta.label}
                  </a>
                ) : (
                  <Link
                    to={path.cta.to}
                    className="inline-flex font-montserrat text-sm font-semibold text-foreground underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground/70 transition-colors"
                  >
                    {path.cta.label}
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {(t1q || t2q) && (
        <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 bg-foreground text-primary-foreground">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-12">
                {tTitle}
              </h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-10 sm:gap-12">
              {[
                { q: t1q, a: t1a },
                { q: t2q, a: t2a },
              ]
                .filter((t) => t.q)
                .map((t, i) => (
                  <Reveal key={t.a} delay={i * 80}>
                    <blockquote>
                      <p className="font-montserrat text-lg leading-relaxed text-primary-foreground/80 mb-5 whitespace-pre-line">
                        “{t.q}”
                      </p>
                      <footer className="font-montserrat text-sm text-primary-foreground/50">
                        {t.a}
                      </footer>
                    </blockquote>
                  </Reveal>
                ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-6">
              Not sure where you fit?
            </h2>
            <p className="font-montserrat text-lg text-muted-foreground leading-relaxed mb-8">
              Send a note. We'll point you to the right next step — volunteer, athlete, or partner.
            </p>
            <Link
              to="/contact"
              className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
            >
              Contact us
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
