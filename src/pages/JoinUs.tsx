import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { useContent } from "@/hooks/useContent";
import { PageOpener, StoryPhoto } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/marketing/Reveal";

const JoinUs = () => {
  const heroTag = useContent("join.hero.tag", "Volunteer with us");
  const heroTitle = useContent("join.hero.title", "Five steps to join the team.");
  const heroSubtext = useContent(
    "join.hero.subtext",
    "No experience needed — just a willingness to show up. Work through the list below and you'll be part of one of the most rewarding communities on campus."
  );
  const s1t = useContent("join.step1.title", "Learn about us");
  const s1b = useContent(
    "join.step1.body",
    "Read the story of the chapter. Know what you're walking into before you fill anything out."
  );
  const s2t = useContent("join.step2.title", "Fill out an interest form");
  const s2b = useContent(
    "join.step2.body",
    "A short form so we know who you are and how to reach you."
  );
  const s2url = useContent("join.step2.cta_url", "https://forms.gle/2YyjdjmrMPQz8UrB8");
  const s3t = useContent("join.step3.title", "Join our GroupMe");
  const s3b = useContent(
    "join.step3.body",
    "That's where practices, rides, and last-minute asks live."
  );
  const s3url = useContent("join.step3.cta_url", "https://groupme.com/join_group/116786870/3sLL3IHw");
  const s4t = useContent("join.step4.title", "Complete online training");
  const s4b = useContent(
    "join.step4.body",
    "Protective Behaviors and any required volunteer training — we'll send the links."
  );
  const s5t = useContent("join.step5.title", "Show up to practices & events");
  const s5b = useContent(
    "join.step5.body",
    "This is the real step. Put a practice on your calendar and go."
  );
  const bottomTitle = useContent("join.bottom.title", "Stuck on a step?");
  const bottomBody = useContent(
    "join.bottom.body",
    "Reach out. We'll help you get unstuck."
  );

  const steps = [
    { title: s1t, description: s1b, cta: { label: "Read our story", href: "/about", external: false } },
    { title: s2t, description: s2b, cta: { label: "Interest form", href: s2url, external: true } },
    { title: s3t, description: s3b, cta: { label: "Join GroupMe", href: s3url, external: true } },
    { title: s4t, description: s4b },
    { title: s5t, description: s5b, cta: { label: "View events", href: "/events", external: false } },
  ];

  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set());
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const toggleStep = (index: number) => {
    setCheckedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisibleSteps((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const progress = (checkedSteps.size / steps.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <PageOpener eyebrow={heroTag} title={heroTitle} subtitle={heroSubtext} />

      <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-2xl px-5 sm:px-8 py-3 flex items-center gap-4">
          <span className="font-montserrat text-sm font-semibold text-foreground whitespace-nowrap">
            {checkedSteps.size}/{steps.length}
          </span>
          <div className="flex-1 h-1 bg-secondary overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          {checkedSteps.size === steps.length && (
            <span className="font-montserrat text-sm font-semibold text-primary">You're in.</span>
          )}
        </div>
      </div>

      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl space-y-0">
          {steps.map((step, i) => {
            const isChecked = checkedSteps.has(i);
            const isVisible = visibleSteps.has(i);

            return (
              <div
                key={step.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-index={i}
                className="relative pl-14 pb-12 last:pb-0"
              >
                {i < steps.length - 1 && (
                  <div
                    className={`absolute left-[17px] top-10 bottom-0 w-px transition-colors duration-500 ${
                      isChecked ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}

                <button
                  type="button"
                  onClick={() => toggleStep(i)}
                  className={`absolute left-0 top-0 flex items-center justify-center w-9 h-9 border transition-all duration-300 ${
                    isChecked
                      ? "bg-primary border-primary text-primary-foreground"
                      : "bg-background border-border text-muted-foreground hover:border-primary/50"
                  }`}
                  aria-label={isChecked ? `Unmark step ${i + 1}` : `Mark step ${i + 1} complete`}
                >
                  {isChecked ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <span className="font-display text-sm">{i + 1}</span>
                  )}
                </button>

                <div
                  className={`transition-all duration-700 ease-out ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <h2
                    className={`font-display text-2xl sm:text-3xl font-medium tracking-tight mb-3 ${
                      isChecked ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {step.title}
                  </h2>
                  <p className="font-montserrat text-muted-foreground leading-relaxed mb-4 whitespace-pre-line">
                    {step.description}
                  </p>
                  {step.cta &&
                    (step.cta.external ? (
                      <a
                        href={step.cta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-montserrat text-sm font-semibold underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground/70"
                      >
                        {step.cta.label}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        to={step.cta.href}
                        className="inline-flex font-montserrat text-sm font-semibold underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground/70"
                      >
                        {step.cta.label}
                      </Link>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <StoryPhoto
        src="/hero-so-alt.jpg"
        alt="Special Olympics Ohio athlete racing at the USA Games"
        position="center 30%"
        credit="Special Olympics Ohio / USA Games"
      />

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 bg-secondary">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-6">
              {bottomTitle}
            </h2>
            <p className="font-montserrat text-lg text-muted-foreground leading-relaxed mb-8 whitespace-pre-line">
              {bottomBody}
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

export default JoinUs;
