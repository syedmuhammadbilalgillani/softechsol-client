import TestimonialSection from "@/components/testimonial-section";
import { buttonVariants } from "@/components/ui/button";
import { DOMAIN_URL } from "@/constants/url";
import ProjectCard from "@/components/project-card";
import { getDisplayProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { ArrowRight, FolderOpen } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore SoftechSol's portfolio of successful projects. View our work showcase featuring innovative software solutions, web applications, and digital transformations for clients worldwide.",
  openGraph: {
    title: "Projects | Our Work Showcase",
    description:
      "Explore SoftechSol's portfolio of successful projects. View our work showcase featuring innovative software solutions and digital transformations.",
    url: `${DOMAIN_URL}/projects`,
    siteName: "SoftechSol",
    images: [
      {
        url: `${DOMAIN_URL}/home_hero.jpg`,
        width: 1200,
        height: 630,
        alt: "SoftechSol Projects Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Our Work Showcase",
    description:
      "Explore SoftechSol's portfolio of successful projects and innovative software solutions.",
    images: [`${DOMAIN_URL}/home_hero.jpg`],
    creator: "@SoftechSol",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/projects",
  },
};

const ProjectsPage = () => {
  // Static data (content/projects.ts), the same list Home uses.
  const projectsData = getDisplayProjects();

  const hasProjects = projectsData.length > 0;

  // Structured data: only what is visibly on the page.
  const jsonLd = hasProjects
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ItemList",
            name: "SoftechSol projects",
            itemListElement: projectsData.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: project.title,
            })),
          },
        ],
      }
    : null;

  return (
    <main className="bg-slate-50">
      {jsonLd && (
        <script
          type="application/ld+json"
          // "<" is escaped so CMS text can never close the script tag.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* Hero: same structure as the About page */}
      <header className="relative bg-[#0c1227] text-white pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-slate-800">
        {/* Ambient brand glow in the center so pattern lights up */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#0054a0]/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Pattern background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg
            className="absolute inset-0 h-full w-full text-sky-400/35"
            aria-hidden="true"
          >
            <pattern
              id="hero-pattern"
              patternUnits="userSpaceOnUse"
              width="52"
              height="90"
              patternTransform="scale(0.85)"
            >
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                d="m0,15 26-15 26,15v30l-26,15-26-15zM26,60v30"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#hero-pattern)" />
          </svg>
          {/* Subtle bottom fade to blend smoothly */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c1227]/30 via-transparent to-[#0c1227]" />
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-4xl space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0054a0]/20 text-sky-200 border border-[#0054a0]/40 text-xs font-semibold uppercase tracking-wider">
            Our Work
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Projects built to <span className="text-sky-400">make an impact.</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Explore the products and experiences we have created with our
            clients.
          </p>
        </div>
      </header>

      <section
        aria-labelledby="projects-section"
        className="mx-auto max-w-6xl px-4 py-14 md:py-20"
      >
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#0054a0]">
              Portfolio
            </p>
            <h2
              id="projects-section"
              className="text-2xl font-bold text-[#0c1227] md:text-4xl"
            >
              Selected projects
            </h2>
          </div>
        </div>

        {/* Projects Grid or Empty State */}
        {!hasProjects ? (
          <div className="flex flex-col items-center justify-center px-4 py-16 md:py-24">
            <div className="mb-6 rounded-full bg-gray-50 p-6">
              <FolderOpen
                className="h-16 w-16 text-gray-400"
                aria-hidden="true"
              />
            </div>
            <h3 className="mb-3 text-center text-2xl font-semibold text-gray-900 md:text-3xl">
              No Projects Available
            </h3>
            <p className="mb-8 max-w-md text-center text-gray-600">
              We&#39;re currently updating our portfolio. Check back soon to see
              our latest work and innovative solutions.
            </p>
            <Link
              href="/contact"
              aria-label="Contact us"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Get in Touch
            </Link>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
            {projectsData.map((project, index) => (
              <li key={project.id} className="flex">
                <ProjectCard project={project} index={index} />
              </li>
            ))}
          </ul>
        )}

        {/* Closing call to action: every page should end with a next step */}
        {hasProjects && (
          <div className="relative mt-14 overflow-hidden rounded-3xl bg-linear-to-br from-[#0c1227] via-[#14386a] to-[#0054a0] px-7 py-12 text-white md:mt-20 md:px-14 md:py-16">
            <div
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold leading-tight md:text-4xl">
                  Have a project in mind?
                </h2>
                <p className="mt-3 text-lg text-slate-200">
                  Tell us what you want to build and we will help you plan the
                  next step.
                </p>
              </div>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 bg-white px-8 text-base font-semibold text-[#0c1227] hover:bg-sky-100",
                )}
              >
                Talk to an expert
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

      </section>

      {/* Our Promise: top-level in <main> (like Services and Home) so it is full width, not nested in the narrow container */}
      {hasProjects && <TestimonialSection />}
    </main>
  );
};

export default ProjectsPage;
