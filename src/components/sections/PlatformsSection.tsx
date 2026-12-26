import { ArrowRight, ArrowUpRight, Building2, ChevronRight, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { platforms, shiftOrigin } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export default function PlatformsSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const Product = standalone ? "h2" : "h3";
  return (
    <section id="platforms" aria-labelledby="platforms-title" className={`platforms-section ${standalone ? "pt-24 sm:pt-28" : "pt-16 sm:pt-20"} pb-16 sm:pb-20`}>
      <div className="container max-w-6xl">
        {standalone && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-600 mb-7">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-indigo-700"><Home size={15} /> Home</Link>
            <ChevronRight size={15} /><span aria-current="page">Our Platforms</span>
          </nav>
        )}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="eyebrow uppercase flex items-center gap-2"><Building2 size={16} /> For educational institutions</p>
          <Heading id="platforms-title" className="text-4xl sm:text-5xl font-bold tracking-tight mt-3 mb-4 text-slate-950">
            Our <span className="text-indigo-700">Platforms</span>
          </Heading>
          <p className="text-slate-600 leading-relaxed sm:text-lg">
            Colleges and students can use these tools alongside our training programs to practise coding, prepare for exams, track attendance and build resumes.
          </p>
        </div>
        <ul className="grid md:grid-cols-2 gap-5 sm:gap-6" aria-label="Our platforms">
          {platforms.map(platform => {
            const details = shiftOrigin + "/platforms/" + platform.slug;
            return (
              <li key={platform.slug} className={`platform-card platform-${platform.slug}`}>
                <div className="flex items-center gap-4 relative">
                  <div className="platform-logo">
                    <img src={"/assets/" + platform.logo} width="48" height="48" alt="" loading={standalone ? "eager" : "lazy"} />
                  </div>
                  <div>
                    <p className="platform-category">{platform.category}</p>
                    <Product className="mt-1.5 text-2xl font-bold text-slate-950">{platform.name}</Product>
                  </div>
                </div>
                <p className="text-slate-600 leading-relaxed my-5 flex-1 relative">{platform.description}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-slate-200/70 pt-3">
                  <a href={details} className="inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-700 hover:underline">
                    Explore {platform.name} <ArrowRight size={16} />
                  </a>
                  <a href={platform.url} target="_blank" rel="noopener noreferrer"
                    onClick={() => trackEvent("outbound_platform_click", { platform: platform.slug })}
                    aria-label={`Visit ${platform.name} (opens in a new tab)`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-700 hover:underline">
                    Visit platform <ArrowUpRight size={16} />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 items-center">
          <a className="hero-action bg-indigo-700 text-white hover:bg-indigo-800" href="mailto:support@melmaa.com?subject=Platform%20access%20for%20our%20institution">
            Ask about campus access <ArrowUpRight size={17} />
          </a>
          <Link to="/trainings#programs" className="inline-flex min-h-11 items-center gap-2 font-semibold text-indigo-700 hover:underline">
            Our Training Programs <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
