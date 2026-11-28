import { Link } from "react-router-dom";
import { useContent } from "@/hooks/useContent";
import { PageOpener, StoryPhoto } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/marketing/Reveal";

const About = () => {
  const title = useContent("about.title", "Our Story");
  const storyTitle = useContent(
    "about.story.title",
    "Sports change lives — when everyone gets to play."
  );
  const storyP1 = useContent(
    "about.story.p1",
    "Special Olympics at The Ohio State University is a student-led chapter of the global Special Olympics movement. We exist so athletes with intellectual disabilities in Columbus have what every competitor deserves: coaching, competition, and a team that shows up."
  );
  const storyP2 = useContent(
    "about.story.p2",
    "Started by Buckeyes who saw inclusion as something you build — not something you talk about — this chapter partners with Special Olympics Ohio to run practices, host events, raise funds, and put student energy behind athletes year-round."
  );
  const valuesTitle = useContent("about.values.title", "What we stand for");
  const v1t = useContent("about.values.v1_title", "Inclusion");
  const v1b = useContent(
    "about.values.v1_body",
    "Everyone deserves a jersey, a huddle, and a chance to compete — ability is never the barrier. Opportunity is."
  );
  const v2t = useContent("about.values.v2_title", "Teamwork");
  const v2b = useContent(
    "about.values.v2_body",
    "Athletes, volunteers, coaches, and families win together. Showing up for each other is the point."
  );
  const v3t = useContent("about.values.v3_title", "Courage");
  const v3b = useContent(
    "about.values.v3_body",
    "Competition asks athletes to try, fail, and try again — and it asks campus to cheer that courage out loud."
  );
  const v4t = useContent("about.values.v4_title", "Joy");
  const v4b = useContent(
    "about.values.v4_body",
    "Friendship, pride, and celebration aren't side effects of sport. They're the reason we do this."
  );
  const impactTitle = useContent("about.impact.title", "What this chapter has built");
  const impactIntro = useContent(
    "about.impact.intro",
    "The scoreboard that matters most isn't medals — it's people who found their place:"
  );
  const impactBullets = useContent(
    "about.impact.bullets",
    "Engaged over 500 OSU student volunteers\nSupported dozens of local athletes across sports competitions\nRaised over $50,000 through Polar Plunge\nPartnered with campus groups to grow inclusion beyond one club\nBuilt lasting friendships between athletes and Buckeyes"
  );
  const nationalTitle = useContent("about.national.title", "The mission we carry");
  const nationalBody = useContent(
    "about.national.body",
    '"The mission of Special Olympics is to provide year-round sports training and athletic competition in a variety of Olympic-type sports for children and adults with intellectual disabilities, giving them continuing opportunities to develop physical fitness, demonstrate courage, experience joy and participate in a sharing of gifts, skills and friendship with their families, other Special Olympics athletes and the community."'
  );
  const bullets = impactBullets
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <PageOpener
        eyebrow="About the chapter"
        title={title}
        subtitle="A Buckeye student organization built around year-round sports, courage, and belonging."
      />

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.15] tracking-[-0.02em] mb-8">
              {storyTitle}
            </h2>
            <div className="space-y-6 font-montserrat text-lg text-muted-foreground leading-[1.7]">
              <p className="whitespace-pre-line">{storyP1}</p>
              <p className="whitespace-pre-line">{storyP2}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <StoryPhoto
        src="/ceremony-so.jpg"
        alt="Team Ohio athletes at a Special Olympics USA Games ceremony"
        position="center 35%"
        credit="Special Olympics Ohio / USA Games"
      />

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 bg-secondary">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium tracking-[-0.02em] mb-12">
              {valuesTitle}
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
            {[
              { t: v1t, b: v1b },
              { t: v2t, b: v2b },
              { t: v3t, b: v3b },
              { t: v4t, b: v4b },
            ].map((v, i) => (
              <Reveal key={v.t} delay={i * 70}>
                <div className="border-l-2 border-primary pl-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight mb-2">
                    {v.t}
                  </h3>
                  <p className="font-montserrat text-muted-foreground leading-relaxed whitespace-pre-line">
                    {v.b}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StoryPhoto
        src="/community-so.jpg"
        alt="Special Olympics Ohio athletes marching at Summer Games"
        credit="Special Olympics Ohio"
      />

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-medium tracking-[-0.02em] mb-6">
              {impactTitle}
            </h2>
            <p className="font-montserrat text-lg text-muted-foreground mb-8">{impactIntro}</p>
            <ul className="space-y-4 font-montserrat text-muted-foreground">
              {bullets.map((b) => (
                <li key={b} className="flex gap-3 items-start">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 bg-foreground text-primary-foreground">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-8 text-primary">
              {nationalTitle}
            </h2>
            <p className="font-montserrat text-lg leading-[1.7] text-primary-foreground/80 whitespace-pre-line">
              {nationalBody}
            </p>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
              <Link
                to="/get-involved"
                className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
              >
                Get involved
              </Link>
              <Link
                to="/leadership"
                className="font-montserrat text-sm text-white/70 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white/70 transition-colors"
              >
                Meet the leadership team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default About;
