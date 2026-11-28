import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { PageOpener } from "@/components/marketing/PageHero";
import { Reveal } from "@/components/marketing/Reveal";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mwprzken", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        toast.success("Message sent. We'll get back to you soon.");
        form.reset();
      } else {
        toast.error("Couldn't send that. Please try again.");
      }
    } catch {
      toast.error("Couldn't send that. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <PageOpener
        eyebrow="Contact"
        title="Say hello."
        subtitle="Questions about volunteering, athletes, sponsorship, or Plunge — send a note."
      />

      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-20">
          <Reveal>
            <h2 className="font-display text-3xl font-medium tracking-[-0.02em] mb-3">
              Send a message
            </h2>
            <p className="font-montserrat text-muted-foreground mb-8">
              We usually reply within a day or two during the academic year.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="name" className="font-montserrat">
                  Name *
                </Label>
                <Input
                  id="name"
                  name="name"
                  required
                  className="font-montserrat rounded-sm mt-1.5"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <Label htmlFor="email" className="font-montserrat">
                  Email *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="font-montserrat rounded-sm mt-1.5"
                  placeholder="your.email@osu.edu"
                />
              </div>
              <div>
                <Label htmlFor="subject" className="font-montserrat">
                  Subject
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  className="font-montserrat rounded-sm mt-1.5"
                  placeholder="What's this about?"
                />
              </div>
              <div>
                <Label htmlFor="message" className="font-montserrat">
                  Message *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  className="font-montserrat rounded-sm mt-1.5 min-h-[150px]"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex bg-primary px-7 py-3.5 font-montserrat text-sm font-semibold text-white hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send message"}
              </button>
            </form>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-10 lg:pt-2">
              <div>
                <p className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
                  Email
                </p>
                <a
                  href="mailto:contact@soosu.org"
                  className="font-display text-2xl tracking-tight hover:text-primary transition-colors"
                >
                  contact@soosu.org
                </a>
              </div>
              <div>
                <p className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
                  Find us
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed">
                  Ohio Union
                  <br />
                  1739 N High St
                  <br />
                  Columbus, OH 43210
                </p>
              </div>
              <div>
                <p className="font-montserrat text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
                  Follow
                </p>
                <div className="flex flex-col gap-2 font-montserrat">
                  <a
                    href="https://www.instagram.com/osuspecialolympics/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-foreground/20 hover:decoration-foreground/70"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://linkedin.com/company/soosu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 decoration-foreground/20 hover:decoration-foreground/70"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Contact;
