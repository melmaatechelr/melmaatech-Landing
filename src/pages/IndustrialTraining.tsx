import { industrialBatch, intakeMessage } from "@/lib/programs";
import React from "react";
import PlatformsSection from "@/components/sections/PlatformsSection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "../components/layout/Header";
import Footer from "../components/Footer";
import TrainingEnquiry from "@/components/TrainingEnquiry";
import {
  ArrowRight, BookOpen, Briefcase, CheckCircle2, Clock,
  Code2, Database, Globe, GraduationCap,
  Layers, Lightbulb, Monitor, Phone, Rocket, Star,
  Users, Wrench, Bot, ChevronRight, Home,
} from "lucide-react";

const highlights = [
  { icon: Rocket, label: "Real-time Learning" },
  { icon: Layers, label: "Hands-on Projects" },
  { icon: Briefcase, label: "Industry-Relevant Skills" },
  { icon: Bot, label: "AI Tools Exposure" },
  { icon: GraduationCap, label: "Career Guidance" },
  { icon: Star, label: "Placement Support" },
  { icon: BookOpen, label: "Resume Building" },
  { icon: Globe, label: "LinkedIn Profile Optimisation" },
  { icon: Users, label: "Communication & Soft Skills" },
  { icon: Code2, label: "Practical Development Experience" },
];

const techStack = [
  { category: "Backend Programming", icon: Code2, color: "from-blue-500 to-blue-700", bg: "bg-blue-50", border: "border-blue-200", items: ["Core Java", "Advanced Java", "Java Frameworks"] },
  { category: "Database", icon: Database, color: "from-green-500 to-green-700", bg: "bg-green-50", border: "border-green-200", items: ["MySQL", "Oracle", "Supabase"] },
  { category: "Frontend Technologies", icon: Monitor, color: "from-orange-500 to-orange-700", bg: "bg-orange-50", border: "border-orange-200", items: ["HTML", "CSS", "JavaScript"] },
  { category: "Development Tools", icon: Wrench, color: "from-purple-500 to-purple-700", bg: "bg-purple-50", border: "border-purple-200", items: ["Git", "GitHub", "Visual Studio Code", "Eclipse"] },
  { category: "AI Tools", icon: Bot, color: "from-pink-500 to-pink-700", bg: "bg-pink-50", border: "border-pink-200", items: ["ChatGPT", "Claude", "Cursor", "Antigravity", "Other AI-assisted dev tools"] },
];

const projects = [
  { icon: Code2, title: "Java Application Project", desc: "Real-world use case application built end-to-end" },
  { icon: Globe, title: "Website Development Project", desc: "Using HTML, CSS, JavaScript — full frontend build" },
  { icon: Star, title: "Personal Portfolio Project", desc: "Showcase your skills with a professional portfolio" },
  { icon: Briefcase, title: "Industry-level Projects", desc: "Additional projects mirroring real industry standards" },
];

const whatYouLearn = [
  "Build applications and websites from scratch",
  "Work on hands-on real-time projects",
  "Develop professional communication skills",
  "Prepare professional resumes",
  "Optimise LinkedIn profiles",
  "Build a personal portfolio",
  "Understand AI tools for software development",
  "Learn digital marketing fundamentals",
  "Gain career and industry insights",
];

const whyMelmaa = [
  { icon: Briefcase, label: "Real-time industry-oriented training" },
  { icon: Layers, label: "Hands-on learning approach" },
  { icon: Code2, label: "Practical project experience" },
  { icon: BookOpen, label: "Training documentation provided" },
  { icon: Monitor, label: "Real-time project exposure" },
  { icon: Star, label: "Certificate for professional profile building" },
  { icon: GraduationCap, label: "Career guidance included" },
  { icon: Rocket, label: "Placement-oriented support" },
];

const IndustrialTraining: React.FC = () => {

  return (
    <div className="min-h-screen bg-white flagship-page training-detail">
      <Header />
      <main id="main-content" tabIndex={-1}>
        {/* FLAGSHIP HERO */}
        <section className="relative overflow-hidden bg-slate-950 pt-24 pb-14 sm:pt-28 sm:pb-20" aria-label="Industrial training program introduction">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-900/60 via-slate-950 to-slate-950" aria-hidden="true" />
          <div className="container relative">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm text-slate-300 mb-8 flex-wrap">
              <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors"><Home className="w-3.5 h-3.5" />Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <Link to="/trainings" className="flex items-center hover:text-white transition-colors">Trainings</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              <span aria-current="page" className="text-white font-medium">Industrial Training</span>
            </nav>
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 sm:gap-10 lg:gap-14 items-center">
              <figure className="relative max-w-lg mx-auto w-full order-2">
                <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-400/25 to-violet-500/25 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900">
                  <img src="/assets/crr1-640.webp" srcSet="/assets/crr1-640.webp 640w, /assets/crr1-1280.webp 1280w"
                    sizes="(min-width: 1024px) 460px, (min-width: 640px) 512px, calc(100vw - 32px)"
                    alt="An instructor with students from a previous Melmaa Tech training group in the classroom"
                    className="w-full aspect-[3/2] object-cover" loading="eager" fetchPriority="high" decoding="async" width="1280" height="843" />
                  <figcaption className="px-5 py-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-300">
                    <span>From a previous training group</span>
                    <a href="#projects" className="inline-flex items-center gap-1.5 text-cyan-200 hover:underline">Student projects <ArrowRight size={15} /></a>
                  </figcaption>
                </div>
              </figure>
              <div className="max-w-2xl order-1">
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-300/25 bg-indigo-400/10 px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-indigo-200 mb-6">
                  <span className="h-2 w-2 rounded-full bg-cyan-300" /> Next batch · Enquiries open
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.08]">
                  Industrial Training for Diploma Students{" "}
                  <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-transparent">{industrialBatch}</span>
                </h1>
                <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">Learn Full Stack Java with AI over six months in Eluru or online. Build a Java application, a website and a portfolio with guidance from our team.</p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-8">
                  <Button className="gap-2 min-h-12 px-6 bg-white text-slate-950 hover:bg-cyan-50 font-bold" asChild>
                    <a href="#training-enquiry">Ask about enrolment <ArrowRight className="w-4 h-4" /></a>
                  </Button>
                  <Button variant="outline" className="min-h-12 border-white/30 bg-white/5 text-white hover:bg-white/10" asChild>
                    <a href="#curriculum">Explore the curriculum</a>
                  </Button>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
                  {[{ icon: Clock, label: "6 months" }, { icon: GraduationCap, label: "For diploma students" }, { icon: Monitor, label: "Online & offline" }].map(({ icon: Icon, label }) => (
                    <span key={label} className="flex items-center gap-2"><Icon className="w-4 h-4 text-cyan-300" />{label}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <nav aria-label="On this page" className="program-nav"><div className="container flex gap-2 overflow-x-auto">
          {[["overview", "Overview"], ["curriculum", "Curriculum"], ["projects", "Projects"], ["platforms", "Our Platforms"], ["training-faq", "FAQs"], ["training-enquiry", "Enquire"]].map(([id, label]) => <a key={id} href={`#${id}`} className="whitespace-nowrap px-4 py-3 rounded-lg text-sm font-semibold">{label}</a>)}
        </div></nav>
        {/* INTRODUCTION */}
        <section className="py-12 sm:py-16 bg-gradient-to-b from-gray-50 to-white" id="overview" aria-label="Program introduction">
          <div className="container max-w-4xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">About the Training Program</h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed text-center">
              Melmaa Tech Industrial Training Program is a <strong>six-month industrial training program</strong> for Diploma students, focused on Full Stack Java development, practical projects, modern development tools, AI tools, career guidance, and hands-on learning. Explore the curriculum below and ask our team about the program details.
            </p>
          </div>
        </section>

        {/* PROGRAM DETAILS */}
        <section className="py-12 sm:py-16 bg-white" aria-label="Program details">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Program Details</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
              {[
                { label: "Program", value: "Industrial Training Program" },
                { label: "Next batch", value: industrialBatch },
                { label: "Duration", value: "6 Months" },
                { label: "Target Audience", value: "Diploma Students" },
                { label: "Training Domain", value: "Full Stack Java with AI" },
                { label: "Training Mode", value: "Online & Offline" },
                { label: "Learning Approach", value: "Real-time + Hands-on + Industry Skills", span: "lg:col-span-2" },
              ].map(({ label, value, span = "" }) => (
                <Card key={label} className={`border border-primary/15 hover:shadow-md transition-shadow ${span}`}>
                  <CardContent className="p-4 sm:p-5">
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">{label}</p>
                    <p className="text-sm sm:text-base font-semibold text-gray-800 leading-snug">{value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="py-12 sm:py-16 bg-gradient-to-br from-primary/5 via-white to-secondary/5" aria-label="Training highlights">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Training Highlights</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
              {highlights.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center gap-3 p-4 sm:p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0"><Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" /></div>
                  <span className="text-xs sm:text-sm font-semibold text-gray-700 leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGIES */}
        <section className="py-12 sm:py-16 bg-white" id="curriculum" aria-label="Technologies you will learn">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 text-center">Technologies You Will Learn</h2>
            <p className="text-center text-gray-500 mb-10 max-w-2xl mx-auto text-sm sm:text-base">A comprehensive curriculum covering backend, frontend, databases, tools, and cutting-edge AI technologies.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
              {techStack.map(({ category, icon: Icon, color, bg, border, items }) => (
                <div key={category} className={`rounded-xl border ${border} ${bg} p-4 sm:p-5 hover:shadow-md transition-shadow`}>
                  <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br ${color} mb-3`}><Icon className="w-5 h-5 text-white" /></div>
                  <h3 className="text-sm font-bold text-gray-800 mb-3 leading-tight">{category}</h3>
                  <ul className="space-y-1.5">
                    {items.map(item => (
                      <li key={item} className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600"><CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="py-12 sm:py-16 bg-gradient-to-b from-gray-50 to-white" id="projects" aria-label="Projects and practical learning">
          <div className="container">
            <div className="text-center mb-10 max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Projects and Practical Learning</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">Practise building a Java application and a website, then bring the work together in your personal portfolio.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {projects.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="relative bg-white rounded-xl border border-primary/15 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Icon className="w-6 h-6 text-white" /></div>
                  <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2">{title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs sm:text-sm text-gray-400 mt-6 italic">Discuss project scope and deliverables with the training team.</p>
          </div>
        </section>

        <section className="py-16 bg-slate-950 text-white" aria-labelledby="training-gallery-title">
          <div className="container grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-center">
            <div>
              <p className="text-xs font-semibold tracking-[.16em] text-indigo-200 mb-4">FROM OUR TRAINING GALLERY</p>
              <h2 id="training-gallery-title" className="text-3xl sm:text-4xl mb-5">A closer look at learning together.</h2>
              <p className="text-slate-300 leading-relaxed mb-6">Explore a photograph from our existing training gallery and talk to the team about learning with Melmaa Tech.</p>
              <a href="#training-enquiry" className="inline-flex items-center gap-2 text-white font-semibold border-b border-indigo-300 py-3">Ask about the {industrialBatch} batch <ArrowRight size={18} /></a>
            </div>
            <figure>
              <a href="/assets/crr2-1280.webp" target="_blank" rel="noopener noreferrer" aria-label="Open training gallery photograph in a new tab"><img src="/assets/crr2-640.webp" srcSet="/assets/crr2-640.webp 640w, /assets/crr2-1280.webp 1280w" sizes="(min-width: 768px) 45vw, 92vw" alt="Group photograph in a classroom from the Melmaa Tech training gallery" width="1600" height="900" loading="lazy" decoding="async" className="w-full rounded-2xl border border-white/20" /></a>
              <figcaption className="mt-3 text-sm text-slate-400">Training gallery · A previous student group</figcaption>
            </figure>
          </div>
        </section>
        {/* WHAT YOU LEARN */}
        <section className="py-12 sm:py-16 bg-white" aria-label="What students will learn">
          <div className="container max-w-5xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">What Students Will Learn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {whatYouLearn.map(item => (
                <div key={item} className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-gray-700 font-medium leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY MELMAA TECH */}
        <section className="py-12 sm:py-16 bg-gradient-to-br from-primary/5 via-white to-secondary/5" aria-label="Why choose Melmaa Tech">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">Why Choose Melmaa Tech</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-5xl mx-auto">
              {whyMelmaa.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center gap-3 p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0"><Icon className="w-6 h-6 text-white" /></div>
                  <span className="text-xs sm:text-sm font-semibold text-gray-700 leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PlatformsSection />

        {/* PROGRAM FAQ */}
        <section id="training-faq" className="py-12 sm:py-16 bg-white" aria-labelledby="training-faq-title">
          <div className="container max-w-3xl">
            <h2 id="training-faq-title" className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">Industrial Training FAQs</h2>
            <div className="space-y-3">
              {[
                { question: "Who can join this program?", answer: "The program is designed for diploma students." },
                { question: "How long is the training?", answer: "The program runs for six months." },
                { question: "What will students learn?", answer: "The program covers Full Stack Java with AI, including Java, databases, web technologies, development tools and hands-on projects." },
                { question: "Which technologies and tools are included?", answer: "The curriculum lists Core Java, Advanced Java, Java Frameworks, MySQL, Oracle, Supabase, HTML, CSS, JavaScript, Git, GitHub, Visual Studio Code, Eclipse, and AI-assisted development tools such as ChatGPT, Claude and Cursor." },
                { question: "What projects do students build?", answer: "Students work on a Java application project, a website development project using HTML, CSS and JavaScript, a personal portfolio project, and additional industry-level projects." },
                { question: "Do students receive a certificate?", answer: "Yes. The program includes a certificate of completion along with career guidance, resume building and placement-oriented support." },
                { question: "Is the training online or in person?", answer: "The program offers online and offline training modes." },
                { question: "How can I prepare for placements?", answer: "Use Sadhana for coding and interview practice and ATS Pilot to compare your resume with a job description. Ask our team about platform access." },
                { question: "When does the next batch start?", answer: intakeMessage },
              ].map(({ question, answer }) => (
                <details key={question} className="group rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 open:bg-white open:shadow-sm">
                  <summary className="cursor-pointer font-semibold text-gray-900 min-h-11">{question}</summary>
                  <p className="pt-3 text-sm sm:text-base leading-relaxed text-gray-600">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 sm:py-20 bg-gradient-to-br from-primary via-primary/90 to-secondary" aria-label="Training enquiries">
          <div className="container text-center max-w-3xl">
            <Lightbulb className="w-12 h-12 text-white/80 mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">Ready to Start Your Industrial Training?</h2>
            <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed">{intakeMessage}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="gap-2 bg-white text-primary hover:bg-gray-50 font-bold text-base px-8 py-3 min-h-[48px] shadow-lg hover:shadow-xl transition-all hover:scale-105" asChild>
                <a href="tel:+917997280049" aria-label="Call Melmaa Tech about training"><Phone className="w-4 h-4" />Call the team</a>
              </Button>
              <Button variant="outline" className="gap-2 border-white bg-transparent text-white hover:bg-white/10 font-semibold text-base px-8 py-3 min-h-[48px]" asChild>
                <Link to="/contact?interest=industrial-training" aria-label="Visit contact page to enquire">Enquire About Training <ArrowRight className="w-4 h-4" /></Link>
              </Button>
            </div>
            <p className="text-white/60 text-sm mt-6 flex flex-wrap justify-center gap-4">
              <a href="tel:+917997280049" className="hover:text-white transition-colors">7997280049</a>
              <span>|</span>
              <a href="tel:+919640591713" className="hover:text-white transition-colors">9640591713</a>
              <span>|</span>
              <a href="mailto:support@melmaa.com" className="hover:text-white transition-colors">support@melmaa.com</a>
            </p>
          </div>
        </section>

        {/* INTERNAL LINKS */}
        <section className="py-8 bg-white border-t border-gray-100" aria-label="Related links">
          <div className="container">
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link to="/trainings" className="flex items-center gap-1.5 text-primary hover:underline font-medium"><BookOpen className="w-3.5 h-3.5" />All Trainings</Link>
              <span className="text-gray-300">|</span>
              <Link to="/contact?interest=industrial-training" className="flex items-center gap-1.5 text-primary hover:underline font-medium"><Phone className="w-3.5 h-3.5" />Contact Us</Link>
              <span className="text-gray-300">|</span>
              <Link to="/platforms" className="flex items-center gap-1.5 text-primary hover:underline font-medium"><Layers className="w-3.5 h-3.5" />Our Platforms</Link>
              <span className="text-gray-300">|</span>
              <Link to="/" className="flex items-center gap-1.5 text-primary hover:underline font-medium"><Home className="w-3.5 h-3.5" />Melmaa Tech Home</Link>
            </div>
          </div>
        </section>
        <div className="container py-16 sm:py-24"><TrainingEnquiry /></div>
      </main>
      <div className="mobile-enquiry-bar" aria-label="Training quick contact"><a href="tel:+917997280049" className="bg-white text-indigo-800 border border-indigo-200"><Phone size={16} />Call the team</a><a href="#training-enquiry" className="bg-indigo-700 text-white">Enquire<ArrowRight size={16} /></a></div>
      <Footer />
    </div>
  );
};

export default IndustrialTraining;
