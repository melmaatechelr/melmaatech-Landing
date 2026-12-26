import React from 'react';
import { Instagram, Linkedin, MessageCircle, Mail, Phone, MapPin, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { business, industrialPath } from '@/lib/site';
import { trackEvent } from '@/lib/analytics';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Instagram',
      url: business.sameAs[1],
      icon: Instagram,
      color: 'hover:bg-pink-500 hover:text-white'
    },
    {
      name: 'LinkedIn',
      url: business.sameAs[0],
      icon: Linkedin,
      color: 'hover:bg-blue-500 hover:text-white'
    },
    {
      name: 'WhatsApp',
      url: business.whatsappUrl,
      icon: MessageCircle,
      color: 'hover:bg-green-500 hover:text-white'
    }
  ];

  const quickLinks = [
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Our Platforms', href: '/platforms' },
    { name: 'Trainings', href: '/trainings' },
    { name: 'Industrial Training', href: industrialPath },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' }
  ];

  const services = [
    { name: 'Web Development', id: 'web-development' },
    { name: 'Mobile Apps', id: 'mobile-apps' },
    { name: 'Enterprise Software', id: 'enterprise-software' },
    { name: 'Logo Design', id: 'logo-design' }
  ];

  return (
    <footer className="relative bg-slate-950 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full filter blur-3xl opacity-70 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-secondary/20 to-primary/20 rounded-full filter blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Main Footer Content */}
        <div className="py-12 sm:py-16">
          <div className="grid lg:grid-cols-12 gap-6 sm:gap-8">
            
            {/* Company Info */}
            <div className="lg:col-span-4 text-center lg:text-left">
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-4 sm:space-y-6"
              >
                {/* Logo and Company Name */}
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="relative rounded-xl bg-white p-2">
                    <img 
                      src="/assets/melmaa-logo-240.webp" width="240" height="166"
                      alt="Melmaa Tech" 
                      className="h-16 sm:h-20 w-auto drop-shadow-lg"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-xl opacity-50" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Software development, digital design and practical technology training from Eluru, Andhra Pradesh.
                </p>

                {/* Contact Info */}
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-3 text-slate-300 hover:text-primary transition-colors group justify-center lg:justify-start">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <a
                      href={`mailto:${business.email}`}
                      onClick={() => trackEvent("email_click", { location: "footer" })}
                      className="hover:text-primary transition-colors"
                    >
                      {business.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300 hover:text-secondary transition-colors group justify-center lg:justify-start">
                    <div className="p-2 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                      <Phone className="w-4 h-4" />
                    </div>
                    <a
                      href={business.phoneHref}
                      onClick={() => trackEvent("phone_click", { location: "footer" })}
                      className="hover:text-secondary transition-colors"
                    >
                      {business.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3 text-slate-300 justify-center lg:justify-start">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <address className="not-italic leading-relaxed text-sm sm:text-base">
                      {business.address.streetAddress},<br />
                      {business.address.addressLocality}, {business.address.district},<br />
                      {business.address.addressRegion} {business.address.postalCode}, {business.address.countryName}
                    </address>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex gap-3 justify-center lg:justify-start">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      aria-label={`${social.name} (opens in a new tab)`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        if (social.name === "WhatsApp") trackEvent("whatsapp_click", { location: "footer" });
                      }}
                      className={`p-2 sm:p-3 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-sm text-white ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 text-center lg:text-left">
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-4 sm:space-y-6"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white relative">
                  Quick Links
                  <span className="absolute -bottom-2 left-1/2 lg:left-0 transform -translate-x-1/2 lg:translate-x-0 w-12 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
                </h2>
                <ul className="space-y-2 sm:space-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm sm:text-base text-slate-300 hover:text-primary transition-all duration-300 flex items-center gap-2 group hover:translate-x-1 justify-center lg:justify-start"
                      >
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" />
                        <span>{link.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Services */}
            <div className="lg:col-span-3 text-center lg:text-left">
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4 sm:space-y-6"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white relative">
                  Our Services
                  <span className="absolute -bottom-2 left-1/2 lg:left-0 transform -translate-x-1/2 lg:translate-x-0 w-12 h-1 bg-gradient-to-r from-secondary to-primary rounded-full" />
                </h2>
                <ul className="space-y-2 sm:space-y-3">
                  {services.map((service, index) => (
                    <li key={service.id}>
                      <motion.a
                        href="/#services"
                        aria-label={service.name}
                        className="text-sm sm:text-base text-slate-300 hover:text-secondary transition-all duration-300 flex items-center gap-2 group justify-center lg:justify-start"
                        whileHover={{ x: 5 }}
                        initial={false}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary opacity-60 group-hover:opacity-100 transition-opacity" />
                        <span>{service.name}</span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-3 text-center lg:text-left">
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-4 sm:space-y-6"
              >
                <h2 className="text-lg sm:text-xl font-bold text-white relative">
                  Stay Connected
                  <span className="absolute -bottom-2 left-1/2 lg:left-0 transform -translate-x-1/2 lg:translate-x-0 w-12 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Contact us for updates on our services, technology insights, and training programs.
                </p>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex justify-center lg:justify-start gap-2">
                    <Button asChild className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 px-4 min-h-[44px]">
                      <a
                        href={`mailto:${business.email}?subject=Melmaa%20Tech%20updates`}
                        onClick={() => trackEvent("email_click", { location: "footer_cta" })}
                      >
                        <Mail className="w-4 h-4 mr-2" /> Email our team
                      </a>
                    </Button>
                  </div>
                  <p className="text-xs text-slate-400 flex items-center gap-2 justify-center lg:justify-start">
                    <span aria-hidden="true" className="w-2 h-2 rounded-full bg-green-400" />
                    Reach us directly by email.
                  </p>
                </div>

              </motion.div>
            </div>
          </div>
        </div>

        <Separator className="bg-white/10" />

        {/* Bottom Bar */}
        <div className="py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-center md:text-left">
            <motion.p 
              className="text-slate-300 text-xs sm:text-sm flex items-center gap-2 justify-center md:justify-start"
              initial={false}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              © <span suppressHydrationWarning>{currentYear}</span> Melmaa Tech. Made with
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-400 animate-pulse mx-1" /> 
              in India. All rights reserved.
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
