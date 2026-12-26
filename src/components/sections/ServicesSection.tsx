import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Globe, Smartphone, Code, ArrowRight, CheckCircle, Megaphone, Palette, Handshake } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Professional web applications and responsive websites built with modern technologies. From corporate sites to complex SaaS platforms.",
    features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Modern UI/UX"],
    color: "from-blue-500 to-cyan-500",
    benefits: [
      "React/Next.js development",
      "Progressive Web Apps (PWA)",
      "E-commerce platforms",
      "Content management systems"
    ]
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications with seamless performance. iOS and Android apps that enhance user engagement.",
    features: ["iOS & Android", "Cross-platform", "Native Performance", "User-friendly"],
    color: "from-purple-500 to-pink-500",
    benefits: [
      "React Native development",
      "Flutter applications",
      "Native iOS & Android",
      "API integrations"
    ]
  },
  {
    icon: Code,
    title: "Enterprise Software Development",
    description: "End-to-end software product development from concept to deployment. Scalable, maintainable software that solves real business problems.",
    features: ["Custom Solutions", "Scalable Architecture", "API Integration", "Cloud Ready"],
    color: "from-green-500 to-emerald-500",
    benefits: [
      "Full-stack development",
      "Microservices architecture",
      "DevOps & deployment",
      "Database design"
    ]
  },

{
    icon: Megaphone,
    title: "Digital Marketing",
    description: "We empower brands all over the world to create stronger connections with their customers and build lifelong loyalty.",
    features: ["Branding", "Audience Research", "Strategy", "Ad Creation", "Campaign Management"],
    color: "from-orange-500 to-red-500",
    benefits: [
      "Personalization",
      "Engagement",
      "Optimization",
      "SEO"
    ]
  },

  {
    icon: Palette,
    title: "Logo Design",
    description: "Crafting unique, memorable logos that capture your brand’s identity and leave a lasting impression.",
    features: ["Custom Logo Concepts", "Multiple Design Options", "Scalable Vector Formats", "Brand Consistency","Revisions & Refinements"],
    color: "from-pink-500 to-purple-500",
    benefits: [
      "Understanding Your Brand",
      "Color and Typography Selection",
      "Concept Development",
      "Revision and Feedback"
    ]
  },
  
  {
    icon: Handshake,
    title: "Partner With Us",
    description: "Have a promising software product idea? Let's bring it to life together. We invest in and develop innovative ideas through strategic collaboration",
    features: ["AI Products", "Idea analysis", "Business model creation", "Strategy Building"],
    color: "from-teal-500 to-green-500",
    benefits: [
      "Accelerate Time-to-Market",
      "Make Smarter Business Decisions",
      "Build a Scalable Business Foundation",
      "Gain a Competitive Edge"
    ]
  }
  
];

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<number | null>(null);
  

  const handleServiceClick = (index: number) => {
    setSelectedService(selectedService === index ? null : index);
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <motion.div
          variants={staggerContainer}
          initial={false}
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-medium mb-4 sm:mb-6"
          >
            <Code className="w-4 h-4" />
            Our Services
          </motion.div>
          
          <motion.h2
            variants={fadeInUp}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4"
          >
            Everything from Development to Branding Under One Roof
          </motion.h2>
          
          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4"
          >
            We deliver cutting-edge software &amp; branding solutions tailored to your business needs and objectives.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial={false}
          whileInView="animate"
          viewport={{ once: true }}
          className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/50 backdrop-blur-sm">
                <CardHeader className="pb-3 sm:pb-4 p-4 sm:p-6">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  
                  <CardTitle className="text-lg sm:text-xl md:text-2xl mb-2 group-hover:text-primary transition-colors leading-tight">
                    {service.title}
                  </CardTitle>
                  
                  <CardDescription className="text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6 pt-0">
                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-xs sm:text-sm"
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  {/* Benefits - Expandable */}
                  <div className="space-y-2 sm:space-y-3">
                    <Button
                      variant="ghost"
                      onClick={() => handleServiceClick(index)}
                      aria-expanded={selectedService === index}
                      aria-label={`Key benefits of ${service.title}`}
                      className="w-full justify-between p-0 h-auto font-medium text-primary hover:text-primary/80 text-sm sm:text-base min-h-[44px]"
                    >
                      Key Benefits
                      <ArrowRight className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform ${selectedService === index ? 'rotate-90' : ''}`} />
                    </Button>
                    
                    {selectedService === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-2"
                      >
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                    <Link
                      to="/contact#project-enquiry"
                      aria-label={`Enquire about ${service.title}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
                    >
                      Discuss your project
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={fadeInUp}
          initial={false}
          whileInView="animate"
          viewport={{ once: true }}
          className="flex justify-center items-center text-center mt-12 sm:mt-16"
        >
          <Card className="max-w-2xl w-full mx-auto bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                Meet with our team to discuss your timeline, budget and technical requirements.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button
                  size="default"
                  data-cal-namespace="30min"
                  data-cal-link="melmaatech/30min"
                  data-cal-config='{"layout":"month_view"}'
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 min-h-[44px] px-6 py-3"
                >
                  Schedule a meeting
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" size="default" className="min-h-[44px] px-6 py-3 border-primary/30" asChild>
                  <Link to="/contact#project-enquiry">Send a project enquiry</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </section>
  );
}
