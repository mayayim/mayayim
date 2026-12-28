import { Fragment } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";

const PROJECTS = [
  {
    id: "research",
    href: "/georgia-tech/ai-literacy-poster.pdf",
    label: "accessibility gaps in ai education resources",
    title: "Accessibility Gaps in AI Education Resources",
    cover: "/georgia-tech/ai-literacy.png",
    type: "AI COMMUNICATIONS RESEARCH • RESEARCH POSTER • 2026",
    tags: "Readability Analysis, Jargon Coding, Audience Analysis",
    color: "text-periwinkle",
    description: "analyzing jargon and reading level in free AI resources for teachers from four AI companies",
    fullCover: true,
    newTab: true,
    cta: "see the poster (PDF) ↗",
  },
  {
    id: "openai-audit",
    href: "/georgia-tech/openai-academy-audit.pdf",
    label: "openai academy audit",
    title: "OpenAI Academy Accessibility Audit",
    cover: "/georgia-tech/openai-academy-audit-cover.jpg",
    type: "AI ACCESSIBILITY RESEARCH • AUDIT • 2026",
    tags: "Accessibility Auditing, WCAG 2.2, Screen Reader + Keyboard Testing",
    color: "text-periwinkle",
    description: "testing whether screen reader and keyboard-only students can sign in and start a course on OpenAI Academy",
    newTab: true,
    cta: "read the audit (PDF) ↗",
  },
  {
    id: "2",
    href: "/projects/2",
    label: "2",
    title: "2",
    cover: "/covers/2.svg",
    type: "PRODUCT DESIGN • INTERNSHIP • 2026",
    tags: "Product Designer, 7 Months, Early Literacy Research, Bilingual Language Development, Learning Experience Design, AI Workflow Automation",
    color: "text-periwinkle",
    description:
      "strengthening language development and literacy for bilingual elementary school students",
  },
  {
    id: "impulse",
    href: "/projects/impulse",
    label: "impulse",
    title: "impulse @ Georgia Tech",
    cover: "/covers/impulse.svg",
    objectPosition: "object-bottom",
    type: "COMMUNITY + SYSTEMS DESIGN • CLUB FOUNDING • 2026",
    tags: "Co-Founder, 6 Months, Community Building, Program Planning, Brand Design, Marketing Strategy",
    color: "text-periwinkle",
    description: "founding an organization for early design career education",
  },
  {
    id: "apple-advanced-manufacturing-center",
    href: "/projects/apple-advanced-manufacturing-center",
    label: "apple advanced manufacturing center",
    title: "Apple Advanced Manufacturing Center",
    cover: "/covers/apple-advanced-manufacturing-center.svg",
    type: "BRAND STRATEGY + DESIGN • INTERNSHIP • 2026",
    tags: "Brand Designer, 4 Months, Brand Strategy, Brand Guidelines, Copywriting, Packaging + Social Design",
    color: "text-periwinkle",
    description: "brand strategy for apple's manufacturing training center",
  },
  {
    id: "camp-swamp",
    href: "/projects/camp-swamp",
    label: "camp swamp",
    title: "Camp Swamp",
    cover: "/covers/camp-swamp.svg",
    type: "BRAND DESIGN + CONTENT STRATEGY MANAGEMENT • INTERNSHIP • 2024",
    tags: "Lead Brand Designer + Media Relations Manager, 7 Weeks, Brand Identity, Web Mockups, Photo + Video, Social Media, Team Management",
    color: "text-periwinkle",
    description: "brand redesign for better engagement + reach",
  },
  {
    id: "jareds-heart-of-success",
    href: "/projects/jareds-heart-of-success",
    label: "jared's heart of success",
    title: "Jared’s Heart of Success",
    cover: "/covers/jareds-heart-of-success.svg",
    type: "BRAND DESIGN • PRO BONO PROJECT • 2024",
    tags: "Lead Brand Designer, 6 Weeks, Brand Identity, Brand Guidelines, Design Handoff",
    color: "text-periwinkle",
    description:
      "creating better navigation with information architecture",
  },
];


const SPEC_PREVIEWS = [
  {
    id: "junti",
    href: "/projects/junti",
    label: "JUNTÍ",
    title: "JUNTÍ",
    cover: "/covers/junti.svg",
    type: "PRODUCT MANAGEMENT • CASE STUDY • 2025",
    tags: "Líder De Proyecto, 1 Mes, Investigación De Usuarios, Wireframes, Diseño De UX, Presentación En Español",
    color: "text-periwinkle",
    description: "helping students discover + share their culture",
  },
];

const GT_LINKS = [
  { id: "thinking-of-you", label: "thinking of you project" },
  { id: "sift", label: "sift" },
  { id: "playback", label: "PLAYBACK" },
  { id: "the-paperspace", label: "the PaperSpace" },
];

// Bold dividers, keyed by the first project in each group.
const HEADINGS = {
  research: "communications research",
  impulse: "design work",
};
const GT_HEADING = "spec projects";

function Preview({ p, className }) {
  return (
    <section id={p.id} className={className}>
    <Link
      href={p.href}
      target={p.newTab ? "_blank" : undefined}
      className="block transition-opacity hover:opacity-95"
    >
      <img
        src={p.cover}
        alt={p.title}
        className={`w-full rounded-sm object-cover ${p.fullCover ? "aspect-[4/3]" : "aspect-[16/7]"} ${p.objectPosition ?? ""}`}
      />
    </Link>
    <p className="mt-4 font-body text-lg font-semibold text-ink">
      {p.title}
    </p>
    <p className="mt-2 font-body text-sm uppercase tracking-wide text-stone">
      {p.type}
    </p>
    <p className={`mt-1 font-body text-sm ${p.color}`}>{p.tags}</p>
    {p.description && (
      <p className="mt-4 font-body text-sm leading-relaxed text-stone">
        {p.description}
      </p>
    )}
    <Link
      href={p.href}
      target={p.newTab ? "_blank" : undefined}
      className={`mt-4 inline-block font-body text-sm hover:underline ${p.color}`}
    >
      {p.cta ?? "view project →"}
    </Link>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <div id="top" className="flex flex-1 flex-col px-6 pt-16 sm:px-12 sm:pt-24">
      <div className="flex gap-10">
        <div className="hidden shrink-0 md:block">
          <div className="sticky top-24">
            <Link
              href="/"
              className="block whitespace-nowrap font-body text-sm text-stone hover:text-periwinkle transition-colors"
            >
              ← back to home
            </Link>
            <ul className="mt-8 space-y-2 whitespace-nowrap font-body text-sm text-stone">
              {[...PROJECTS, ...SPEC_PREVIEWS, ...GT_LINKS].map((p) => {
                const heading =
                  p.id === SPEC_PREVIEWS[0].id ? GT_HEADING : HEADINGS[p.id];
                return (
                  <Fragment key={p.id}>
                    {heading && (
                      <li className="pt-4 font-semibold text-ink first:pt-0">
                        <a
                          href={`#${p.id}-group`}
                          className="hover:text-periwinkle transition-colors"
                        >
                          {heading}
                        </a>
                      </li>
                    )}
                    <li>
                      <a href={`#${p.id}`} className="hover:text-periwinkle transition-colors">
                        {p.label}
                      </a>
                    </li>
                  </Fragment>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mx-auto min-w-0 max-w-4xl flex-1">
          <Link
            href="/"
            className="mb-8 block font-body text-sm text-stone hover:text-periwinkle transition-colors md:hidden"
          >
            ← back to home
          </Link>
          <p className="max-w-2xl font-body text-[16pt] leading-snug text-stone">
            exploring the intersection of technology, design, and culture to
            connect people to one another and themselves
          </p>
          <nav
            aria-label="project categories"
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-body text-sm font-semibold text-stone md:hidden"
          >
            <span className="font-normal text-stone">jump to:</span>
            {[
              ["research", HEADINGS.research],
              ["impulse", HEADINGS.impulse],
              [SPEC_PREVIEWS[0].id, GT_HEADING],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}-group`}
                className="whitespace-nowrap hover:text-periwinkle transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
          {PROJECTS.map((p) => (
            <Fragment key={p.id}>
              {HEADINGS[p.id] && (
                <h2 id={`${p.id}-group`} className={`${p.id === "research" ? "mt-10" : "mt-16"} border-t border-haze pt-10 font-body text-2xl font-semibold text-ink`}>
                  {HEADINGS[p.id]}
                </h2>
              )}
              <Preview p={p} className={HEADINGS[p.id] ? "mt-8" : "mt-16"} />
            </Fragment>
          ))}

          <h2 id={`${SPEC_PREVIEWS[0].id}-group`} className="mt-16 border-t border-haze pt-10 font-body text-2xl font-semibold text-ink">
            {GT_HEADING}
          </h2>

          {SPEC_PREVIEWS.map((p) => (
            <Preview key={p.id} p={p} className="mt-8" />
          ))}

          <section id="thinking-of-you" className="mt-16">
            <img
              src="/covers/thinking-of-you.svg"
              alt="the thinking of you project"
              className="w-full rounded-sm"
            />
            <p className="mt-4 font-body text-lg font-semibold text-ink">
              the thinking of you project
            </p>
            <p className="mt-2 font-body text-sm uppercase tracking-wide text-stone">
              INTERACTIVE AI PLATFORMS &bull; CONTRA FIGMA MAKE-A-THON &bull;
              2025
            </p>
            <p className="mt-1 font-body text-sm text-periwinkle">
              Product Designer, 1 Day, Interaction Design, Vibecoding (Figma Make)
            </p>
            <p className="mt-4 font-body text-sm leading-relaxed text-stone">
              the thinking of you project is an interactive platform to
              simplify emotional expression and digital sharing with one
              click. I created this project to explore how we might utilize
              generative AI as a tool to foster connection in simple ways.
            </p>
            <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-stone">
              This project was fully coded with generative AI in Figma Make
              in <span className="font-semibold">1 day.</span>
            </p>
            <a
              href="https://thethinkingofyouproject.figma.site"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-body text-sm text-periwinkle hover:underline"
            >
              the thinking of you project ↗
            </a>
          </section>

          <section id="sift" className="mt-16">
            <img
              src="/covers/sift.svg"
              alt="sift"
              className="w-full rounded-sm"
            />
            <p className="mt-4 font-body text-lg font-semibold text-ink">
              sift
            </p>
            <p className="mt-2 font-body text-sm uppercase tracking-wide text-stone">
              PRODUCT MANAGEMENT + DESIGN &bull; CASE STUDY &bull; 2026
            </p>
            <p className="mt-1 font-body text-sm text-periwinkle">
              Project Lead, 1 Week, User Research, Product Design, AI Prototyping
            </p>
            <p className="mt-2 font-body text-sm text-stone">
              <span className="text-stone">COLLABORATORS</span>{" "}
              <span className="text-periwinkle">
                Kwesi Asante, Srihas Nakarikanti
              </span>
            </p>
            <p className="mt-4 font-body text-sm leading-relaxed text-stone">
              Sift is an app that filters a restaurant&rsquo;s menu against a
              diner&rsquo;s dietary restrictions by pulling ingredient data
              from the supplier invoices and POS that is confirmed and
              sorted before a customer arrives. This project was created in
              response to researching how people with dietary constraints
              navigate busy dining environments and identifying design
              opportunities that better support their underlying goals
              during these constrained moments.
            </p>
            <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-stone">
              Prototype generated by feeding screens into Figma Make.
            </p>
          </section>

          <section id="playback" className="mt-16">
            <img
              src="/covers/playback.svg"
              alt="PLAYBACK"
              className="w-full rounded-sm"
            />
            <p className="mt-4 font-body text-lg font-semibold text-ink">
              PLAYBACK
            </p>
            <p className="mt-2 font-body text-sm uppercase tracking-wide text-stone">
              PRODUCT DESIGN &bull; CASE STUDY &bull; 2026
            </p>
            <p className="mt-1 font-body text-sm text-periwinkle">
              Product Designer, 1 Week, Trend Research, Product Design, AI Image Generation
            </p>
            <p className="mt-4 font-body text-sm leading-relaxed text-stone">
              PLAYBACK is a small dual CD mixer that allows users to blend
              two CDs together using a crossfader and basic EQ controls,
              without the cost or complexity of professional DJ equipment.
              For this project, I had to find a trend in consumer behavior
              and design a product in response to it. As AI grows,
              consumers have started to pull back from algorithm driven
              experiences and are instead seeking more human, intuitive, and
              in person ones. People are pushing back against convenience
              driven digital interaction, and are looking for more sensory,
              identity driven experiences to feel connected to themselves
              and others. PLAYBACK is a product that provides this
              experience while also acting as a tactile pushback against
              the algorithm driven world.
            </p>
          </section>

          <section id="the-paperspace" className="mt-16">
            <img
              src="/covers/paperspace.svg"
              alt="the PaperSpace"
              className="aspect-[16/7] w-full rounded-sm object-cover"
            />
            <p className="mt-4 font-body text-lg font-semibold text-ink">
              the PaperSpace
            </p>
            <p className="mt-2 font-body text-sm uppercase tracking-wide text-stone">
              PRODUCT MANAGEMENT + INTERACTION DESIGN &bull; PROJECT &bull;
              2025
            </p>
            <p className="mt-1 font-body text-sm text-periwinkle">
              Project Lead, 1 Month, Team Leadership, Spatial UI, Prototyping, Visual Direction
            </p>
            <p className="mt-2 font-body text-sm text-stone">
              <span className="text-stone">COLLABORATORS</span>{" "}
              <span className="text-periwinkle">
                Tiffany Doan, Noa Young, Joel Park, Kam Kennedy
              </span>
            </p>
            <p className="mt-4 font-body text-sm leading-relaxed text-stone">
              The PaperSpace is an interactive spatial lab that examines
              paper as a viable architectural medium. This project was
              proposed as a temporary exhibition in the Robert C. Williams
              Museum of Papermaking to create an immersive experience that
              allows visitors to discover new ways paper can shape space
              through furniture and decorative pieces while expanding
              public understanding of the variety of paper, and
              demonstrating its versatility as a decorative, structural, and
              spatial material.
            </p>
            <p className="mt-4 font-body text-sm leading-relaxed text-stone">
              I managed a team of 5 designers, coordinating the spatial UI
              design, interactive prototype, and screen flows to create an
              intuitive visitor experience. I directed the visual design and
              layout of the final presentation deck, ensuring cohesive
              storytelling and clear communication.
            </p>
            <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-stone">
              Spatial mockups generated with Google Gemini.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
