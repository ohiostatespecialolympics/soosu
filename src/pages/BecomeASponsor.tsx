import { Link } from "react-router-dom";
import { PageOpener } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/marketing/Reveal";

const tiers = [
  {
    name: "Gold",
    amount: "$1,000",
    note: "Premium partnership",
    perks: [
      "Everything in Silver, plus:",
      "Team-branded apparel featuring your logo",
      "A custom volunteer event with athletes",
      "Logo on event banners for the year",
      "Branded products at high-exposure events",
    ],
  },
  {
    name: "Silver",
    amount: "$500",
    note: "Season partner",
    perks: [
      "Everything in Bronze, plus:",
      "Sponsor one full sport team for the season",
      "Logo on event flyers and digital marketing",
      "Invite to volunteer and meet your team",
    ],
  },
  {
    name: "Bronze",
    amount: "$250",
    note: "Athlete sponsor",
    perks: [
      "Sponsor one athlete for the full season",
      "Invite to competitions and fundraisers",
      "Logo on the website and club apparel",
    ],
  },
];

const BecomeASponsor = () => {
  return (
    <div className="min-h-screen bg-background">
      <PageOpener
        eyebrow="Support Us"
        title="Partner with the chapter."
        subtitle="Sponsorship dollars turn into practices, equipment, competitions, and Polar Plunge seasons — not overhead theater."
      />

      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-4">
              Sponsorship levels
            </h2>
            <p className="font-montserrat text-lg text-muted-foreground leading-relaxed mb-12">
              Pick what fits. Every level puts real support behind athletes.
            </p>
          </Reveal>

          <div className="space-y-0 divide-y divide-foreground/10">
            {tiers.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 70}>
                <div className="py-10 sm:py-12 grid sm:grid-cols-[10rem_1fr] gap-6 sm:gap-10">
                  <div>
                    <p className="font-display text-3xl tracking-tight">{tier.name}</p>
                    <p className="font-montserrat text-2xl text-primary mt-1">{tier.amount}</p>
                    <p className="font-montserrat text-xs uppercase tracking-[0.16em] text-muted-foreground mt-2">
                      {tier.note}
                    </p>
                  </div>
                  <ul className="space-y-2.5 font-montserrat text-muted-foreground">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex gap-3 items-start">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 bg-secondary">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-10">
              Why partner with us
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-10">
            {[
              {
                t: "Community impact",
                b: "Your sponsorship funds events, equipment, and programs that serve hundreds of athletes.",
              },
              {
                t: "Real visibility",
                b: "Reach students, families, and community members through practices, competitions, and Plunge.",
              },
              {
                t: "Tax deductible",
                b: "Donations go through The Ohio State University Foundation, a 501(c)(3).",
              },
              {
                t: "A meaningful connection",
                b: "Not just a logo placement — a chance for your people to meet athletes and volunteer.",
              },
            ].map((item, i) => (
              <Reveal key={item.t} delay={i * 60}>
                <div>
                  <h3 className="font-display text-2xl tracking-tight mb-2">{item.t}</h3>
                  <p className="font-montserrat text-muted-foreground leading-relaxed">{item.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-28 bg-foreground text-primary-foreground">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-6">
              Ready to talk?
            </h2>
            <p className="font-montserrat text-lg text-primary-foreground/75 leading-relaxed mb-10">
              Tell us what you're hoping to support. We'll help match a level — or build something custom.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <Link
                to="/contact"
                className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
              >
                Contact us about sponsorship
              </Link>
              <a
                href="/SOOSU_Sponsorship_Packet.pdf"
                download
                className="font-montserrat text-sm text-white/70 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white/70 transition-colors"
              >
                Download sponsorship packet
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default BecomeASponsor;
