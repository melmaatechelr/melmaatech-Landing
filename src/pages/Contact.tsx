import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import TrainingEnquiry from '@/components/TrainingEnquiry';
import { programs, industrialPath } from "@/lib/programs";
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type * as z from 'zod';
import { contactSchema, type Draft } from "@/lib/enquiries";
import EnquiryReview from "@/components/EnquiryReview";
import Header from '../components/layout/Header';
import Footer from '../components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  MessageSquare,
  Users,
  Globe,
  Calendar,
  ArrowRight,
  Building2,
  Zap,
  Shield,
  Award,
  Home,
  ChevronRight
} from "lucide-react";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";
import { business } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

type ContactFormData = z.infer<typeof contactSchema>;

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    details: business.email,
    description: "Send us an email anytime",
    href: `mailto:${business.email}`,
    event: "email_click" as const,
    color: "from-blue-500 to-cyan-500",
    available: "24/7"
  },
  {
    icon: Phone,
    title: "Call Us",
    details: business.phone,
    description: "Mon-Fri from 9am to 6pm",
    href: business.phoneHref,
    event: "phone_click" as const,
    color: "from-green-500 to-emerald-500",
    available: "Business Hours"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    details: business.address.streetAddress,
    description: `${business.address.addressLocality}, ${business.address.district}, ${business.address.addressRegion} ${business.address.postalCode}, ${business.address.countryName}`,
    href: business.mapsUrl,
    event: "cta_click" as const,
    color: "from-purple-500 to-pink-500",
    available: "By Appointment"
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    details: "Chat with our team",
    description: "Send your questions to the team",
    href: business.whatsappUrl,
    event: "whatsapp_click" as const,
    color: "from-orange-500 to-red-500",
    available: "Message Us"
  }
];

const projectTypes = [
  "Website Development",
  "Mobile App Development",
  "Enterprise Software",
  "Digital Marketing",
  "Logo Design",
  "E-commerce Platform",
  "Custom Software",
  "Other"
];

const budgetRanges = [
  "Under ₹1 Lakh",
  "₹1-5 Lakhs",
  "₹5-10 Lakhs",
  "₹10-25 Lakhs",
  "₹25+ Lakhs",
  "Let's Discuss"
];

const whyChooseUs = [
  {
    icon: Users,
    title: "Development Team",
    description: "A technology team working across software, web, mobile and digital services."
  },
  {
    icon: Zap,
    title: "Collaborative Delivery",
    description: "Work with our team to shape scope, priorities and the right technology approach."
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous testing and quality control processes"
  },
  {
    icon: Award,
    title: "Ongoing Support",
    description: "Contact our team about support and next steps for your digital project."
  }
];

const officeHours = [
  { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "10:00 AM - 4:00 PM" },
  { day: "Sunday", hours: "Closed" }
];

const Contact = () => {
  const [emailDraft, setEmailDraft] = useState<Draft | null>(null);
  const [searchParams] = useSearchParams();
  const program = programs.find(item => item.id === searchParams.get("interest"));

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: "",
      message: "",
      projectType: "",
      budget: "",
    },
  });

  const onSubmit = (data: ContactFormData) => {
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Company: ${data.company || "Not provided"}`,
      `Project type: ${data.projectType}`,
      `Budget: ${data.budget}`,
      "",
      "Message:",
      data.message,
    ].join("\n");
    setEmailDraft({ kind: "project", body, subject: "Website enquiry – " + data.subject, email: data.email });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-gradient-to-br from-slate-50 via-white to-blue-50 flagship-page">
      <Header />
      
      <main id="main-content" tabIndex={-1}>
      {program ? (
        <div className="container pt-32 pb-20">
          <Link to={program.link ? industrialPath : "/trainings"} className="inline-block mb-6 text-indigo-700 font-semibold">
            ← {program.link ? "Back to Industrial Training" : "All training programs"}
          </Link>
          <h1 className="text-3xl sm:text-5xl mb-8">{program.title}</h1>
          <TrainingEnquiry key={program.id} program={program} />
        </div>
      ) : <>
      {/* Hero Section */}
      <section className="pt-28 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-gray-500 mb-8 flex-wrap">
            <Link to="/" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Home className="w-3.5 h-3.5" aria-hidden="true" />Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
            <span aria-current="page" className="text-gray-800 font-medium">Contact</span>
          </nav>
          <motion.div
            variants={staggerContainer}
            initial={false}
            animate="animate"
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
            >
              <MessageSquare className="w-4 h-4" />
              Get In Touch
            </motion.div>
            
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              Let's Start Your{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Next Project
              </span>
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              Tell us what you need, who will use it and when you want to launch. We’ll help you plan the next step.
            </motion.p>
            <a href="#project-enquiry" className="hero-action bg-indigo-700 text-white hover:bg-indigo-800">Describe your project <ArrowRight size={18} /></a>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial={false}
            whileInView="animate"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                variants={fadeInUp}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : '_self'}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : ''}
                onClick={() => trackEvent(method.event, { location: "contact_cards", method: method.title })}
                className="group block"
                whileHover={{ y: -10 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group-hover:bg-white">
                  <CardContent className="p-5 text-center break-words">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <method.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {method.title}
                    </h2>
                    
                    <p className="font-semibold text-foreground mb-2 text-sm">
                      {method.details}
                    </p>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {method.description}
                    </p>

                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                      {method.available}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section id="project-enquiry" className="pb-20 pt-6">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            
            {/* Contact Form */}
            <motion.div
              variants={slideInLeft}
              initial={false}
              whileInView="animate"
              viewport={{ once: true }}
            >
              <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
                <CardHeader className="pb-8">
                  <CardTitle className="text-2xl text-center">Tell Us About Your Project</CardTitle>
                  <CardDescription className="text-center">
                    Review your message before sending. You can also copy it into your email app.
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                    <Form {...form}>
                      <form method="post" onSubmit={form.handleSubmit(onSubmit)} onChange={() => setEmailDraft(null)} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name *</FormLabel>
                                <FormControl>
                                  <Input autoComplete="name" placeholder="Your full name" {...field} className="h-12" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email Address *</FormLabel>
                                <FormControl>
                                  <Input autoComplete="email" type="email" placeholder="johnbabu@example.com" {...field} className="h-12" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number *</FormLabel>
                                <FormControl>
                                  <Input type="tel" autoComplete="tel" placeholder="+91 9876543210" {...field} className="h-12" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="company"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Company Name</FormLabel>
                                <FormControl>
                                  <Input autoComplete="organization" placeholder="Your Company Name" {...field} className="h-12" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="projectType"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Project Type *</FormLabel>
                                <FormControl>
                                  <select {...field} className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                    <option value="">Select Project Type</option>
                                    {projectTypes.map((type) => (
                                      <option key={type} value={type}>{type}</option>
                                    ))}
                                  </select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="budget"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Budget Range *</FormLabel>
                                <FormControl>
                                  <select {...field} className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                    <option value="">Select Budget</option>
                                    {budgetRanges.map((range) => (
                                      <option key={range} value={range}>{range}</option>
                                    ))}
                                  </select>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Subject *</FormLabel>
                              <FormControl>
                                <Input placeholder="How can we help you?" {...field} className="h-12" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Project Details *</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us about your project requirements, timeline, and any specific features you need..."
                                  rows={6}
                                  {...field}
                                  className="resize-none"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        {emailDraft ? <EnquiryReview draft={emailDraft} /> : <Button type="submit" className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-lg font-semibold">
                          <Send className="w-5 h-5 mr-2" />Review enquiry
                        </Button>}
                      </form>
                    </Form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              variants={slideInRight}
              initial={false}
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Why Choose Us */}
              <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-6 h-6 text-primary" />
                    Why Choose Melmaa Tech?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {whyChooseUs.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-6 h-6 text-primary" />
                    Office Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {officeHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center py-2">
                        <span className="font-medium">{schedule.day}</span>
                        <span className="text-muted-foreground">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                  <Separator className="my-4" />
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Globe className="w-4 h-4" />
                    <span>We also work with international clients across different time zones</span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-between"
                    data-cal-namespace="30min"
                    data-cal-link="melmaatech/30min"
                    data-cal-config='{"layout":"month_view"}'
                    onClick={() => trackEvent("schedule_meeting_click", { location: "contact_quick_actions" })}
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Schedule a Meeting
                    </div>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-between" asChild>
                    <Link to="/careers">
                      <span className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        View Career Opportunities
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  
                  <Button variant="outline" className="w-full justify-between" asChild>
                    <Link to="/trainings">
                      <span className="flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        Training Programs
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      </>}
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
