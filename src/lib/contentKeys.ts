/**
 * Editable content blocks shown in the CMS.
 * Each entry's `fallback` is what renders if no DB row exists for the key.
 * Add new keys here AND in the component that uses `useContent(key, fallback)`.
 */
export type ContentDef = {
  key: string;
  page: string;
  label: string;
  type?: "text" | "longtext";
  fallback: string;
};

export const CONTENT_DEFS: ContentDef[] = [
  // ── HOME ──
  { key: "home.hero.brand", page: "Home", label: "Hero brand line", fallback: "Special Olympics at Ohio State" },
  { key: "home.hero.headline", page: "Home", label: "Hero headline", type: "longtext", fallback: "Too many athletes never get asked to play." },
  { key: "home.hero.subtext", page: "Home", label: "Hero supporting sentence", type: "longtext", fallback: "We're the Buckeye students who show up anyway — at practice, at competition, and in the quiet weeks in between." },
  { key: "home.hero.cta_primary", page: "Home", label: "Primary CTA label", fallback: "Get involved" },
  { key: "home.why.title", page: "Home", label: "Why heading", fallback: "Sports are where a lot of us learn who we are." },
  { key: "home.why.body", page: "Home", label: "Why body", type: "longtext", fallback: "You learn how to try in front of other people. How to lose without disappearing. How to be part of something that asks something of you.\n\nFor people with intellectual disabilities, that door still gets closed — not because they can't compete, but because nobody put them on a team." },
  { key: "home.chapter.title", page: "Home", label: "Chapter heading", fallback: "So we built the team." },
  { key: "home.chapter.body", page: "Home", label: "Chapter body", type: "longtext", fallback: "Special Olympics at OSU is a student chapter of Special Olympics Ohio. We don't run a one-day pep rally and call it inclusion. We spend the year at practices and competitions with athletes in Columbus — coaching, cheering, riding the bus, packing up equipment, and coming back the next week." },
  { key: "home.scene.title", page: "Home", label: "Season scene heading", fallback: "What a season actually looks like" },
  { key: "home.scene.body", page: "Home", label: "Season scene body", type: "longtext", fallback: "Some nights it's bowling alleys and basketball gyms. Some weekends it's track meets and award ceremonies that go long. In between, it's text threads about rides, last-minute volunteers, and athletes who remember your name.\n\nThat's the work. It's not glamorous. It's better than glamorous." },
  { key: "home.stats.volunteers", page: "Home", label: "Stat — volunteers", fallback: "150+" },
  { key: "home.stats.athletes", page: "Home", label: "Stat — athletes", fallback: "300+" },
  { key: "home.stats.raised", page: "Home", label: "Stat — funds raised", fallback: "$50K+" },
  { key: "home.plunge.title", page: "Home", label: "Polar Plunge heading", fallback: "And once a year, we jump in freezing water." },
  { key: "home.plunge.body", page: "Home", label: "Polar Plunge body", type: "longtext", fallback: "Polar Plunge is our biggest fundraiser — hundreds of Buckeyes diving into the RPAC pool so athletes can keep training. It's loud, a little ridiculous, and it pays for real seasons." },
  { key: "home.plunge.cta", page: "Home", label: "Polar Plunge CTA", fallback: "See Polar Plunge" },
  { key: "home.join.title", page: "Home", label: "Join heading", fallback: "If you can give a few hours, we need you." },
  { key: "home.join.body", page: "Home", label: "Join body", type: "longtext", fallback: "You don't need a coaching certificate. You need to show up. Athletes, volunteers, sponsors — the chapter only works if people decide it matters enough to put on the calendar." },
  { key: "home.join.cta", page: "Home", label: "Join CTA", fallback: "Join us" },

  // ── ABOUT ──
  { key: "about.title", page: "About", label: "Page title", fallback: "Our Story" },
  { key: "about.story.title", page: "About", label: "Our Story heading", fallback: "Sports change lives — when everyone gets to play." },
  { key: "about.story.p1", page: "About", label: "Story paragraph 1", type: "longtext", fallback: "Special Olympics at The Ohio State University is a student-led chapter of the global Special Olympics movement. We exist so athletes with intellectual disabilities in Columbus have what every competitor deserves: coaching, competition, and a team that shows up." },
  { key: "about.story.p2", page: "About", label: "Story paragraph 2", type: "longtext", fallback: "Started by Buckeyes who saw inclusion as something you build — not something you talk about — this chapter partners with Special Olympics Ohio to run practices, host events, raise funds, and put student energy behind athletes year-round." },
  { key: "about.values.title", page: "About", label: "Values heading", fallback: "What we stand for" },
  { key: "about.values.v1_title", page: "About", label: "Value 1 title", fallback: "Inclusion" },
  { key: "about.values.v1_body", page: "About", label: "Value 1 body", type: "longtext", fallback: "Everyone deserves a jersey, a huddle, and a chance to compete — ability is never the barrier. Opportunity is." },
  { key: "about.values.v2_title", page: "About", label: "Value 2 title", fallback: "Teamwork" },
  { key: "about.values.v2_body", page: "About", label: "Value 2 body", type: "longtext", fallback: "Athletes, volunteers, coaches, and families win together. Showing up for each other is the point." },
  { key: "about.values.v3_title", page: "About", label: "Value 3 title", fallback: "Courage" },
  { key: "about.values.v3_body", page: "About", label: "Value 3 body", type: "longtext", fallback: "Competition asks athletes to try, fail, and try again — and it asks campus to cheer that courage out loud." },
  { key: "about.values.v4_title", page: "About", label: "Value 4 title", fallback: "Joy" },
  { key: "about.values.v4_body", page: "About", label: "Value 4 body", type: "longtext", fallback: "Friendship, pride, and celebration aren’t side effects of sport. They’re the reason we do this." },
  { key: "about.impact.title", page: "About", label: "Impact heading", fallback: "What this chapter has built" },
  { key: "about.impact.intro", page: "About", label: "Impact intro", fallback: "The scoreboard that matters most isn’t medals — it’s people who found their place:" },
  { key: "about.impact.bullets", page: "About", label: "Impact bullets (one per line)", type: "longtext", fallback: "Engaged over 500 OSU student volunteers\nSupported dozens of local athletes across sports competitions\nRaised over $50,000 through Polar Plunge\nPartnered with campus groups to grow inclusion beyond one club\nBuilt lasting friendships between athletes and Buckeyes" },
  { key: "about.national.title", page: "About", label: "National mission heading", fallback: "National Special Olympics Mission" },
  { key: "about.national.body", page: "About", label: "National mission body", type: "longtext", fallback: "\"The mission of Special Olympics is to provide year-round sports training and athletic competition in a variety of Olympic-type sports for children and adults with intellectual disabilities, giving them continuing opportunities to develop physical fitness, demonstrate courage, experience joy and participate in a sharing of gifts, skills and friendship with their families, other Special Olympics athletes and the community.\"" },

  // ── GET INVOLVED ──
  { key: "getinvolved.title", page: "Get Involved", label: "Page title", fallback: "Get Involved" },
  { key: "getinvolved.intro", page: "Get Involved", label: "Intro paragraph", type: "longtext", fallback: "There are many ways to support Special Olympics at OSU. Whether you want to volunteer, participate as an athlete, or partner with us, we'd love to have you join our community." },
  { key: "getinvolved.students.title", page: "Get Involved", label: "Students card title", fallback: "Students" },
  { key: "getinvolved.students.desc", page: "Get Involved", label: "Students card description", type: "longtext", fallback: "Join our team of dedicated volunteers who support athletes at practices and events." },
  { key: "getinvolved.athletes.title", page: "Get Involved", label: "Athletes card title", fallback: "Athletes" },
  { key: "getinvolved.athletes.desc", page: "Get Involved", label: "Athletes card description", type: "longtext", fallback: "Are you or someone you know interested in joining Special Olympics?" },
  { key: "getinvolved.partners.title", page: "Get Involved", label: "Partners card title", fallback: "Companies & Clubs" },
  { key: "getinvolved.partners.desc", page: "Get Involved", label: "Partners card description", type: "longtext", fallback: "Partner with us to bring inclusion initiatives to your group or organization." },
  { key: "getinvolved.testimonials.title", page: "Get Involved", label: "Testimonials heading", fallback: "What Our Members Say" },
  { key: "getinvolved.testimonial1.quote", page: "Get Involved", label: "Testimonial 1 quote", type: "longtext", fallback: "Special Olympics is such an incredible organization because it allows Ohio State students to connect with the Columbus community around us. Working with the athletes is an inspiring and heart-warming experience." },
  { key: "getinvolved.testimonial1.attrib", page: "Get Involved", label: "Testimonial 1 attribution", fallback: "— Alex S., Sophomore Volunteer" },
  { key: "getinvolved.testimonial2.quote", page: "Get Involved", label: "Testimonial 2 quote", type: "longtext", fallback: "Being part of this organization has taught me so much about inclusion, patience, and the power of community. I've made lifelong friends here." },
  { key: "getinvolved.testimonial2.attrib", page: "Get Involved", label: "Testimonial 2 attribution", fallback: "— Marcus T., Senior Volunteer" },
  { key: "getinvolved.questions.title", page: "Get Involved", label: "Questions heading", fallback: "Have Questions?" },
  { key: "getinvolved.questions.body", page: "Get Involved", label: "Questions body", fallback: "We'd love to hear from you. Visit our contact page to reach out directly." },

  // ── JOIN US ──
  { key: "join.hero.tag", page: "Join Us", label: "Hero tag", fallback: "Volunteer with us" },
  { key: "join.hero.title", page: "Join Us", label: "Hero title", fallback: "Five steps to\njoin the team." },
  { key: "join.hero.subtext", page: "Join Us", label: "Hero subtext", type: "longtext", fallback: "No experience needed — just a willingness to show up. Follow the checklist below and you'll be part of one of the most rewarding communities on campus." },
  { key: "join.step1.title", page: "Join Us", label: "Step 1 title", fallback: "Learn About Us" },
  { key: "join.step1.body", page: "Join Us", label: "Step 1 body", type: "longtext", fallback: "Special Olympics at Ohio State is a student-run organization that partners with local Special Olympics programs to provide sports training, competition, and community for individuals with intellectual disabilities. No experience needed — just a willingness to show up and make a difference." },
  { key: "join.step2.title", page: "Join Us", label: "Step 2 title", fallback: "Fill Out an Interest Form" },
  { key: "join.step2.body", page: "Join Us", label: "Step 2 body", type: "longtext", fallback: "Let us know you're interested! Fill out our quick interest form so our team can reach out with next steps, upcoming events, and ways to get involved right away." },
  { key: "join.step2.cta_url", page: "Join Us", label: "Step 2 interest form URL", fallback: "https://forms.gle/2YyjdjmrMPQz8UrB8" },
  { key: "join.step3.title", page: "Join Us", label: "Step 3 title", fallback: "Join Our GroupMe" },
  { key: "join.step3.body", page: "Join Us", label: "Step 3 body", type: "longtext", fallback: "Our GroupMe is where we share updates, event reminders, and coordinate everything. It's the fastest way to stay in the loop and connect with other volunteers." },
  { key: "join.step3.cta_url", page: "Join Us", label: "Step 3 GroupMe URL", fallback: "https://groupme.com/join_group/116786870/3sLL3IHw" },
  { key: "join.step4.title", page: "Join Us", label: "Step 4 title", fallback: "Complete Online Training" },
  { key: "join.step4.body", page: "Join Us", label: "Step 4 body", type: "longtext", fallback: "Once you've filled out the interest form and joined the GroupMe, you'll be added to our Canvas page. From there, complete a quick 15-minute online training — it's simple, self-paced, and only needs to be done once." },
  { key: "join.step5.title", page: "Join Us", label: "Step 5 title", fallback: "Show Up to Practices & Events" },
  { key: "join.step5.body", page: "Join Us", label: "Step 5 body", type: "longtext", fallback: "That's it — you're in! Come to weekly practices, attend competitions, and join social events throughout the semester. There's no minimum commitment, but we recommend attending at least 2–3 events per semester to get the most out of the experience." },
  { key: "join.bottom.title", page: "Join Us", label: "Bottom CTA heading", fallback: "Questions? We're Here to Help." },
  { key: "join.bottom.body", page: "Join Us", label: "Bottom CTA body", fallback: "Not sure where to start? Reach out and we'd love to chat." },
];

export const CONTENT_PAGES = Array.from(new Set(CONTENT_DEFS.map(d => d.page)));