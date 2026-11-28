import { useEffect, useState } from "react";
import { PhotoHero } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/marketing/Reveal";

const PolarPlunge = () => {
  const targetDate = new Date("2026-10-27T07:00:00");
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeRemaining({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeRemaining();
    const timer = setInterval(calculateTimeRemaining, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <PhotoHero
        eyebrow="Flagship fundraiser"
        title={"Polar Plunge\n2026"}
        subtitle="Hundreds of Buckeyes diving into freezing water so athletes can keep training. Loud. A little ridiculous. Worth it."
        imageSrc="/plunge-so.jpg"
        imageAlt="Volunteers at a Special Olympics Ohio Polar Plunge"
        imagePosition="center 40%"
        actions={
          <a
            href="https://go.osu.edu/polarplunge25"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
          >
            Donate now
          </a>
        }
      />

      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-20 bg-foreground text-primary-foreground">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="font-montserrat text-[11px] uppercase tracking-[0.22em] text-primary mb-8">
              Until plunge day
            </p>
            <div className="grid grid-cols-4 gap-4 sm:gap-8 border-y border-white/15 py-8">
              {[
                { value: timeRemaining.days, label: "days" },
                { value: timeRemaining.hours, label: "hours" },
                { value: timeRemaining.minutes, label: "min" },
                { value: timeRemaining.seconds, label: "sec" },
              ].map((unit) => (
                <div key={unit.label}>
                  <div className="font-display text-3xl sm:text-5xl md:text-6xl tracking-tight">
                    {unit.value}
                  </div>
                  <div className="mt-2 font-montserrat text-[11px] uppercase tracking-[0.16em] text-white/50">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium tracking-[-0.02em] mb-8">
              Why we freeze on purpose
            </h2>
            <p className="font-montserrat text-lg text-muted-foreground leading-[1.7] mb-6">
              Polar Plunge is Ohio State's wildest winter fundraiser with a purpose. Students jump so Special Olympics athletes can keep practicing, competing, and belonging — year-round, not just for one weekend.
            </p>
            <p className="font-montserrat text-lg text-muted-foreground leading-[1.7]">
              Every dollar goes to sports training, competition, and health programs for athletes with intellectual disabilities in our community.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid sm:grid-cols-3 gap-8 border-y border-foreground/10 py-10">
              {[
                { label: "When", value: "October 27, 2026", note: "7:00 – 8:30 PM" },
                { label: "Where", value: "Basketball Courts", note: "Lincoln Tower" },
                { label: "Goal", value: "$10,000", note: "100% supports athletes" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-primary mb-2">
                    {item.label}
                  </p>
                  <p className="font-display text-2xl tracking-tight mb-1">{item.value}</p>
                  <p className="font-montserrat text-sm text-muted-foreground">{item.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 bg-secondary">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-8">
              What to expect
            </h2>
            <ul className="space-y-4 font-montserrat text-lg text-muted-foreground">
              {[
                "Check-in and costume contest",
                "Warm-up, music, and a lot of noise",
                "OSU athletes and Brutus",
                "Drinks and snacks",
                "Awards and recognition",
                "Long-sleeve shirt distribution",
              ].map((item) => (
                <li key={item} className="flex gap-3 items-start">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-28 bg-foreground text-primary-foreground">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-10">
              2025 in numbers
            </h2>
            <div className="grid grid-cols-3 gap-6 border-y border-white/15 py-10">
              {[
                { value: "150+", label: "brave plungers" },
                { value: "$52K", label: "raised for athletes" },
                { value: "25", label: "participating teams" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl sm:text-4xl md:text-5xl tracking-tight text-white">
                    {stat.value}
                  </div>
                  <div className="mt-2 font-montserrat text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/50">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-14 grid sm:grid-cols-2 gap-10">
              <div>
                <p className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
                  Top fundraising team
                </p>
                <p className="font-display text-2xl tracking-tight mb-1">OSU Football</p>
                <p className="font-montserrat text-white/55">$8,500 raised</p>
              </div>
              <div>
                <p className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
                  Top individual
                </p>
                <p className="font-display text-2xl tracking-tight mb-1">Emma Johnson</p>
                <p className="font-montserrat text-white/55">$2,300 raised</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-14">
              <a
                href="https://go.osu.edu/polarplunge25"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
              >
                Donate to Plunge 2026
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default PolarPlunge;
