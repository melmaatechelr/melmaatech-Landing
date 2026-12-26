import { shiftOrigin } from "@/lib/site";
import { programs, enquiryPath } from "@/lib/programs";
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Star,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const trainingCategories = [
  {
    id: "fundamentals",
    title: "Tech Fundamentals",
    icon: BookOpen,
    content: "Our fundamental courses provide a solid foundation in programming basics, web technologies, and software development methodologies. Perfect for beginners looking to start their tech journey.",
    features: [
      "Java and Python programming",
      "HTML, CSS, and JavaScript basics",
      "Introduction to Programming Concepts",
      "Web Development Fundamentals"
    ]
  },
  {
    id: "advanced",
    title: "Advanced Development",
    icon: Briefcase,
    content: "Dive deeper into specialized areas like full-stack development, mobile app development, cloud services, and DevOps practices. Designed for those looking to enhance their existing technical skills.",
    features: [
      "Full-stack development with Java or Python",
      "Full-Stack Development (React, Node.js)",
      "Mobile App Development",
      "Cloud Services (AWS, Azure)",
      "Cyber Security",
      ".NET Full Stack",
      "Manual and automated testing"
    ]
  },
  {
    id: "career",
    title: "Career Development",
    icon: Star,
    content: "Beyond technical skills, we offer career-focused training including portfolio development, interview preparation, soft skills, and real-world project experience to make you job-ready.",
    features: [
      "Portfolio Development",
      "Interview Preparation",
      "Soft Skills Training",
      "Real-world Project Experience"
    ]
  }
];

const partnerInfo = {
  name: "ShiftEduTech",
  description: "ShiftEduTech is Melmaa Tech’s training division. Students practise programming, work on projects and prepare for technical interviews.",
  website: shiftOrigin + "/"
};

const Training = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    { file: "crr1", alt: "Instructor mentoring students in a classroom during Melmaa Tech training" },
    { file: "crr2", alt: "Group photograph of students from a previous Melmaa Tech training batch" },
    { file: "crr3", alt: "Students participating in an interactive technical training session" },
    { file: "gud1", alt: "Campus training session conducted with engineering and diploma students" },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <>
      <section id="training" className="py-16 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent px-4">
              Software Training & Career Development
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              At Melmaa Tech, working alongside ShiftEduTech, we empower students with industry-relevant training and real-world experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-start">
            <div className="space-y-6 sm:space-y-8">
              {/* Partner Info and Photos - Left Side */}
              <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl border border-slate-100">
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  Learning with ShiftEduTech
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mb-4 sm:mb-6 leading-relaxed">
                  {partnerInfo.description}
                </p>

                {/* Image Slider */}
                <div className="relative w-full aspect-video overflow-hidden rounded-lg sm:rounded-xl group">
                  <img
                    src={`/assets/${slides[currentSlide].file}-640.webp`}
                    srcSet={`/assets/${slides[currentSlide].file}-640.webp 640w, /assets/${slides[currentSlide].file}-1280.webp 1280w`}
                    sizes="(min-width: 768px) 45vw, 90vw"
                    alt={slides[currentSlide].alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    width="1280"
                    height="720"
                  />

                  {/* Previous Button */}
                  <button
                    onClick={prevSlide}
                    className="absolute top-1/2 left-3 transform -translate-y-1/2 bg-white shadow-md hover:shadow-lg hover:scale-110 transition-all rounded-full p-2 min-w-[40px] min-h-[40px] flex items-center justify-center"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5 text-primary" />
                  </button>

                  {/* Next Button */}
                  <button
                    onClick={nextSlide}
                    className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-white shadow-md hover:shadow-lg hover:scale-110 transition-all rounded-full p-2 min-w-[40px] min-h-[40px] flex items-center justify-center"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5 text-primary" />
                  </button>

                  {/* Dots Navigation */}
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className="grid place-items-center h-9 w-9 rounded-full"
                        aria-current={idx === currentSlide ? "true" : undefined}
                        aria-label={`Go to slide ${idx + 1}`}
                      >
                        <span className={`w-3 h-3 rounded-full shadow ring-1 ring-white ${idx === currentSlide ? "bg-primary scale-110" : "bg-slate-200"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Training Categories - Right Side with Highlight Box */}
            <div className="relative">
              {/* Glow Effect Background */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-3xl blur-xl opacity-75 animate-pulse"></div>

              {/* Main Highlight Box */}
              <div className="relative bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-primary/20 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 rounded-2xl"></div>

                <div className="relative z-10">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 lg:mb-6 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Training Categories
                  </h3>

                  <Tabs defaultValue="fundamentals" className="mb-4 sm:mb-6 lg:mb-8">
                    <TabsList className="grid w-full grid-cols-3 mb-3 sm:mb-4 lg:mb-6 h-auto">
                      {trainingCategories.map(category => (
                        <TabsTrigger
                          key={category.id}
                          value={category.id}
                          className="flex items-center justify-center gap-1 px-1 py-2 text-xs xl:text-sm whitespace-normal min-h-[44px]"
                        >
                          <category.icon className="hidden xl:block w-4 h-4 shrink-0" />
                          {category.title.split(' ')[0]}
                        </TabsTrigger>
                      ))}
                    </TabsList>

                    {trainingCategories.map(category => (
                      <TabsContent key={category.id} value={category.id}>
                        <Card className="border-0 shadow-sm">
                          <CardContent className="p-3 sm:p-4 lg:p-6">
                            <p className="text-gray-600 mb-3 sm:mb-4 text-xs sm:text-sm lg:text-base leading-relaxed">{category.content}</p>
                            <ul className="space-y-2 sm:space-y-3">
                              {category.features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-2 lg:gap-3">
                                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-primary mt-0.5 flex-shrink-0" />
                                  <span className="text-xs sm:text-sm lg:text-base">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    ))}
                  </Tabs>

                  <div className="flex flex-col gap-3 mt-4 sm:mt-6 lg:mt-8">
                    <Button className="gap-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 min-h-[44px] text-sm sm:text-base" asChild>
                      <a href={partnerInfo.website} target="_blank" rel="noopener noreferrer">
                        Visit {partnerInfo.name} <ArrowRight size={16} />
                      </a>
                    </Button>
                    <Button variant="outline" className="gap-2 border-primary/30 hover:bg-primary/10 min-h-[44px] text-sm sm:text-base" asChild>
                      <Link to="/contact?interest=industrial-training">Ask about training</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">Education and Internship Initiatives</h2>
          <div className="flex justify-center items-center w-full max-w-5xl mx-auto px-4">
            <img
              src="/assets/education-initiatives-1280.webp"
                srcSet="/assets/education-initiatives-640.webp 640w, /assets/education-initiatives-1280.webp 1280w, /assets/education-initiatives-1920.webp 1920w"
                sizes="(min-width: 1024px) 992px, 92vw"
                width="2161" height="728" loading="lazy" decoding="async"
                alt="Education and internship initiative logos shown in the training program artwork"
                className="w-full object-contain"
              />
          </div>
        </div>
      </section>

      <section id="programs" className="py-16 sm:py-20 bg-white">
        <div className="container">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-gray-800 px-4">
              Our Training Programs
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4">
              Expand your career potential with our diverse, industry-focused programs designed to equip you with practical skills.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {programs.map((program, index) => (
              <Card key={index} className={`hover:shadow-lg transition-shadow relative overflow-hidden ${program.link ? 'border-primary/30 ring-1 ring-primary/10' : ''}`}>
                {program.badge && (
                  <span className="absolute top-3 right-3 bg-gradient-to-r from-primary to-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide z-10">
                    {program.badge}
                  </span>
                )}
                <CardHeader className={`flex flex-row items-center gap-3 sm:gap-4 p-4 sm:p-6 ${program.badge ? "!pt-10" : ""}`}>
                  <program.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary flex-shrink-0" />
                  <CardTitle className="text-lg sm:text-xl font-semibold leading-tight">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0">
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">{program.description}</p>
                  {program.link ? (
                    <Link
                      to={program.link}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group"
                      aria-label={`View details for ${program.title}`}
                    >
                      View Details
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <Link to={enquiryPath(program.id)} className="inline-flex items-center gap-2 font-semibold text-sm text-indigo-700" aria-label={`Enquire about ${program.title}`}>
                      Enquire <ArrowRight size={16} />
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button className="gap-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 min-h-[44px]" asChild>
              <Link to="/trainings">
                View All Training Programs <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Training;
