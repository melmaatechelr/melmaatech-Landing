import { industrialBatch, industrialPath } from "@/lib/site";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

// The two edges trade places along the curve, forming a folded ribbon.
function Ribbon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 780 620" className="hero-ribbon" fill="none">
      <defs>
        <linearGradient id="ribbon-ink" x1="0%" y1="70%" x2="95%" y2="20%">
          <stop stopColor="#0ea5e9" stopOpacity="0" />
          <stop offset=".2" stopColor="#0ea5e9" />
          <stop offset=".5" stopColor="#3b52ec" />
          <stop offset=".76" stopColor="#7135ea" />
          <stop offset="1" stopColor="#ac77ff" />
        </linearGradient>
      </defs>
      <g stroke="url(#ribbon-ink)" strokeWidth="1.6">
        {Array.from({ length: 72 }, (_, i) => (
          <path key={i} d={`M-15 ${490 + i * 1.4}
            C ${210 + i} ${440 - i * 6}, ${210 + i * 2} ${-185 + i * 11}, 430 ${260 + i * 2}
            S ${690 - i * 2} ${15 + i * 3}, 830 ${55 + i * 4}`} />
        ))}
      </g>
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section id="home" className="hero relative isolate overflow-hidden">
      <div className="relative overflow-hidden">
        <Ribbon />
        <div className="container relative">
          <div className="hero-copy">
            <p className="flex items-center gap-2 text-sm font-semibold text-indigo-700">
              <MapPin size={16} aria-hidden="true" /> Melmaa Tech · Eluru, Andhra Pradesh
            </p>
            <h1 className="mt-6 text-slate-950">
              Custom software<br />
              <span className="bg-gradient-to-r from-blue-700 to-violet-700 bg-clip-text text-transparent">for your business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed">
              We build websites, mobile apps and internal tools for businesses. Our team also trains students through hands-on projects and internships.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="hero-action bg-indigo-700 text-white hover:bg-indigo-800 shadow-lg shadow-indigo-200/60">
                Start a project <ArrowRight size={18} />
              </Link>
              <Link to="/trainings" className="hero-action bg-white border border-slate-300 text-slate-900 hover:border-indigo-500">
                Explore training <GraduationCap size={19} />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="relative border-y border-slate-200 bg-white/90">
        <div className="container py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
          <div className="shrink-0">
            <p className="eyebrow uppercase">Next batch</p>
            <h2 className="text-xl mt-1">{industrialBatch}</h2>
          </div>
          <p className="sm:border-l sm:pl-8 text-sm sm:text-base text-slate-600 max-w-2xl">
            Industrial training for diploma students. Learn Full Stack Java with AI through six months of hands-on projects in Eluru or online.
          </p>
          <Link to={industrialPath} className="sm:ml-auto inline-flex min-h-11 items-center gap-2 text-indigo-700 font-semibold text-sm shrink-0 hover:underline">
            View industrial training <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
