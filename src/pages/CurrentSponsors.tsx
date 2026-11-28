import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageOpener } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/marketing/Reveal";

interface Sponsor {
  id: string;
  name: string;
  logo_url: string;
  website_url: string;
  tier: string;
  display_order: number;
}

const CurrentSponsors = () => {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSponsors = async () => {
      try {
        const { data, error } = await supabase
          .from("sponsors")
          .select("*")
          .order("display_order", { ascending: true });
        if (error) throw error;
        setSponsors(data || []);
      } catch (error: unknown) {
        console.error("Error fetching sponsors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSponsors();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <PageOpener
        eyebrow="Partners"
        title="The people who make seasons possible."
        subtitle="Organizations and individuals who put real money and time behind athletes at Ohio State."
      />

      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          {sponsors.length === 0 ? (
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-6">
                Partners coming soon
              </h2>
              <p className="font-montserrat text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl">
                We're building partnerships with organizations that want to stand next to athletes — not just next to a logo wall.
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                <Link
                  to="/become-a-sponsor"
                  className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
                >
                  Become a sponsor
                </Link>
                <Link
                  to="/contact"
                  className="font-montserrat text-sm underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground/70"
                >
                  Contact us
                </Link>
              </div>
            </Reveal>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {sponsors.map((sponsor, i) => (
                <Reveal key={sponsor.id} delay={(i % 3) * 50}>
                  <article className="border-t border-foreground/10 pt-6">
                    <p className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-primary mb-4">
                      {sponsor.tier} sponsor
                    </p>
                    {sponsor.logo_url && (
                      <div className="mb-5 h-16 flex items-center">
                        <img
                          src={sponsor.logo_url}
                          alt=""
                          className="max-h-full max-w-[160px] object-contain"
                        />
                      </div>
                    )}
                    <h2 className="font-display text-2xl font-medium tracking-tight mb-3">
                      {sponsor.name}
                    </h2>
                    {sponsor.website_url && (
                      <a
                        href={sponsor.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-montserrat text-sm underline underline-offset-4 decoration-foreground/25 hover:decoration-foreground/70"
                      >
                        Visit website
                      </a>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {sponsors.length > 0 && (
        <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 bg-foreground text-primary-foreground">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-6">
                Want your name here next?
              </h2>
              <p className="font-montserrat text-lg text-primary-foreground/75 leading-relaxed mb-10">
                Sponsorship funds practices, competitions, and Plunge — the work athletes feel every week.
              </p>
              <Link
                to="/become-a-sponsor"
                className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
              >
                Become a sponsor
              </Link>
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
};

export default CurrentSponsors;
