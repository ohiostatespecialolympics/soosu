import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PageOpener } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/marketing/Reveal";

interface LeadershipMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  quote: string;
  image_url: string;
  display_order: number;
}

const Leadership = () => {
  const [members, setMembers] = useState<LeadershipMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeadershipMembers = async () => {
      try {
        const { data, error } = await supabase
          .from("leadership_members")
          .select("*")
          .order("display_order", { ascending: true });
        if (error) throw error;
        setMembers(data || []);
      } catch (error: unknown) {
        console.error("Error fetching leadership members:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeadershipMembers();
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
        eyebrow="Leadership"
        title="The students who keep the chapter running."
        subtitle="Officers and organizers who put practices on the calendar, raise the money, and show up for athletes."
      />

      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          {members.length === 0 ? (
            <p className="font-montserrat text-muted-foreground text-center">
              Leadership roster coming soon.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
              {members.map((member, i) => (
                <Reveal key={member.id} delay={(i % 3) * 60}>
                  <article>
                    <Avatar className="h-28 w-28 mb-5 rounded-sm">
                      <AvatarImage src={member.image_url} alt={member.name} className="object-cover" />
                      <AvatarFallback className="rounded-sm text-2xl font-display">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <h2 className="font-display text-2xl font-medium tracking-tight mb-1">
                      {member.name}
                    </h2>
                    <p className="font-montserrat text-sm font-semibold text-primary mb-4">
                      {member.position}
                    </p>
                    {member.bio && (
                      <p className="font-montserrat text-sm text-muted-foreground leading-relaxed mb-4">
                        {member.bio}
                      </p>
                    )}
                    {member.quote && (
                      <p className="font-montserrat text-sm italic text-muted-foreground border-l-2 border-primary/40 pl-3">
                        “{member.quote}”
                      </p>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="px-5 sm:px-8 md:px-12 py-20 sm:py-24 bg-foreground text-primary-foreground">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] mb-6">
              Want a leadership role?
            </h2>
            <p className="font-montserrat text-lg text-primary-foreground/75 leading-relaxed mb-10">
              Positions open near the end of each academic year through an application and interview. Start by volunteering first — then talk to us.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <Link
                to="/get-involved"
                className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
              >
                Get involved
              </Link>
              <a
                href="mailto:contact@soosu.org"
                className="font-montserrat text-sm text-white/70 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white/70 transition-colors"
              >
                Email leadership
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Leadership;
