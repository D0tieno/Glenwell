/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, 
  Database, 
  Map as MapIcon, 
  Smartphone, 
  Activity, 
  Layers, 
  Users, 
  CheckCircle2, 
  Globe, 
  ChevronRight, 
  Menu, 
  X,
  FileSpreadsheet,
  Search,
  Settings,
  HelpCircle
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Approach", href: "#approach" },
    { name: "Projects", href: "#projects" },
    { name: "Impact", href: "#impact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md py-3 shadow-sm" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-field-green rounded-lg flex items-center justify-center text-white font-display font-bold text-xl">
            G
          </div>
          <span className={`text-xl font-display font-bold tracking-tight ${isScrolled ? "text-field-green" : "text-white"}`}>
            Glenwell <span className="font-normal opacity-70">Ltd</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-field-green ${isScrolled ? "text-slate-600" : "text-white/80 hover:text-white"}`}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-field-green text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-field-deep transition-all transform hover:scale-105 shadow-md">
            Get in Touch
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? "text-slate-900" : "text-white"} /> : <Menu className={isScrolled ? "text-slate-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-4 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-slate-600 font-medium py-2 border-b border-slate-50 last:border-0"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-field-green text-white px-5 py-3 rounded-xl text-sm font-semibold text-center">
                Get in Touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background with an overlaid pattern */}
      {/* Background with real field image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/input_file_0.png" 
          alt="Agricultural Landscape" 
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-field-green/60 via-slate-900/40 to-slate-950"></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ y: [0, -40, 0], x: [0, 20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-1/4 right-[40%] text-field-green/20"
        >
          <Database className="w-32 h-32" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 40, 0], x: [0, -20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute bottom-1/4 left-[10%] text-tech-gold/10"
        >
          <Globe className="w-48 h-48" />
        </motion.div>
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] topo-lines rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-field-green/10 border border-field-green/20 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-field-green animate-pulse"></span>
              <span className="text-field-green text-xs font-bold uppercase tracking-widest leading-none">Pioneering Enterprise Architecture</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
              Technology for <span className="text-field-green italic">the field.</span><br />
              Data for <span className="text-tech-gold italic">decisions.</span>
            </h1>
            
            <p className="text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
              We build digital systems that help organisations collect, manage, and visualise data for better decision-making in complex environments.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-field-green text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-field-deep transition-all transform hover:translate-y-[-2px] shadow-lg flex items-center gap-2">
                Our Solutions <ChevronRight className="w-5 h-5" />
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
                Learn More
              </button>
            </div>

            <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
              <div className="text-white font-display font-medium text-sm tracking-widest uppercase opacity-40">Trusted By Partners Globally</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="glass-card p-4 rounded-3xl relative">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-tech-gold/20 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-field-green/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
              
              <div className="bg-slate-50 rounded-2xl p-6 shadow-inner">
                {/* Mock Dashboard UI */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Live Monitoring System v2.4</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <div className="text-slate-400 text-xs mb-1 font-medium">Field Reports</div>
                    <div className="text-2xl font-display font-bold text-slate-800">12,482</div>
                    <div className="text-[10px] text-green-600 font-bold mt-1">↑ 14% this month</div>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <div className="text-slate-400 text-xs mb-1 font-medium">Indicators Tracked</div>
                    <div className="text-2xl font-display font-bold text-slate-800">156</div>
                    <div className="text-[10px] text-field-green font-bold mt-1 uppercase tracking-tighter">Active Coverage</div>
                  </div>
                </div>

                <div className="bg-field-green text-white p-4 rounded-xl mb-4 relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="text-xs opacity-80 mb-1">Impact Summary</div>
                    <div className="text-lg font-bold leading-tight">Spatial awareness achieved across 24 regional centers.</div>
                  </div>
                  <div className="absolute right-[-10px] bottom-[-20px] opacity-10">
                    <MapIcon className="w-24 h-24" />
                  </div>
                </div>

                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-lg">
                      <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center flex-shrink-0">
                        <Activity className="w-4 h-4 text-slate-400" />
                      </div>
                      <div className="w-full">
                        <div className="h-2 w-2/3 bg-slate-100 rounded-full mb-2"></div>
                        <div className="h-1.5 w-1/2 bg-slate-50 rounded-full"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SectionHeading = ({ subtitle, title, description, light = false }: { subtitle: string, title: string, description?: string, light?: boolean }) => (
  <div className={`max-w-3xl mb-16 ${light ? "text-white" : ""}`}>
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`inline-block px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest mb-4 ${light ? "bg-white/10 text-white/80" : "bg-field-green/10 text-field-green"}`}
    >
      {subtitle}
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight ${light ? "text-white" : "text-slate-900"}`}
    >
      {title}
    </motion.h2>
    {description && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className={`text-lg leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}
      >
        {description}
      </motion.p>
    )}
  </div>
);

const About = () => (
  <section id="about" className="py-24 bg-white relative overflow-hidden">
    <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none grayscale">
      <img src="/input_file_2.png" alt="Collaborative Workshop" className="w-full h-full object-cover" />
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-field-green/5 flex items-center justify-center">
               <div className="grid grid-cols-2 gap-4 p-8">
                  <div className="w-32 h-32 bg-white rounded-2xl shadow-lg transform -rotate-12 flex items-center justify-center p-4">
                    <Database className="w-12 h-12 text-field-green" />
                  </div>
                  <div className="w-32 h-32 bg-white rounded-2xl shadow-lg transform rotate-6 translate-y-8 flex items-center justify-center p-4">
                    <MapIcon className="w-12 h-12 text-tech-gold" />
                  </div>
                  <div className="w-32 h-32 bg-white rounded-2xl shadow-lg transform rotate-12 translate-x-12 flex items-center justify-center p-4">
                    <Smartphone className="w-12 h-12 text-tech-slate" />
                  </div>
                  <div className="w-32 h-32 bg-white rounded-2xl shadow-lg transform -rotate-6 translate-y-12 flex items-center justify-center p-4">
                    <BarChart3 className="w-12 h-12 text-slate-400" />
                  </div>
               </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-slate-900 to-transparent">
              <div className="text-white">
                <div className="text-4xl font-bold mb-1">2015</div>
                <div className="text-sm font-medium uppercase tracking-widest opacity-70">Established in Nairobi</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div>
          <SectionHeading 
            subtitle="Who We Are" 
            title="Bridging the gap between technology and field realities."
            description="Glenwell Ltd is a technology, data, and information management solutions company supporting organisations working in development, humanitarian, environmental, health, enterprise, and public-sector settings."
          />
          
          <div className="space-y-6">
            <p className="text-slate-600 leading-relaxed">
              Our journey began when we recognised that many organisations struggled to find technology partners who understood their operating realities. Most solutions were too generic, too expensive, or not designed around field conditions.
            </p>
            <p className="text-slate-600 leading-relaxed font-semibold">
              We build solutions that understand the field, support frontline teams, strengthen programme visibility, and help organisations turn raw data into actionable information.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-field-green/10 flex items-center justify-center text-field-green flex-shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Frontend Focus</h4>
                  <p className="text-sm text-slate-500">Frontline teams & beneficiary engagement.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-tech-gold/10 flex items-center justify-center text-tech-gold flex-shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Global Scale</h4>
                  <p className="text-sm text-slate-500">Cross-border programme monitoring.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      icon: <Database className="w-6 h-6" />,
      title: "Information Management Systems",
      desc: "Platforms to capture, store, organise, visualise, and analyse programme data in one central repository."
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Mobile and Offline Data Collection",
      desc: "Android-based applications supporting field data collection in areas with limited or zero connectivity."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Dashboards and Analytics",
      desc: "Interactive monitoring of targets, reporting rates, performance, and programme outcomes."
    },
    {
      icon: <MapIcon className="w-6 h-6" />,
      title: "GIS and Spatial Data Solutions",
      desc: "Using location-based data to support mapping, monitoring, resource management, and planning."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "MEAL Systems",
      desc: "Tracking indicators, activities, milestones, and beneficiary data for accountability and learning."
    },
    {
      icon: <FileSpreadsheet className="w-6 h-6" />,
      title: "Data Migration and Digitisation",
      desc: "Transitioning legacy paper and Excel records into structured, high-integrity digital platforms."
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-field-green/20 to-transparent"></div>
      
      {/* Background image overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none grayscale mix-blend-multiply">
        <img src="/input_file_1.png" alt="Field Work" className="w-full h-full object-cover" />
      </div>

      {/* Background patterns */}
      <div className="absolute inset-0 field-pattern opacity-40"></div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white via-transparent to-transparent"></div>
      
      {/* Floating App Decorations */}
      <div className="absolute top-40 -left-10 w-40 h-80 bg-[#8B5E3C]/5 rounded-3xl rotate-12 blur-sm hidden lg:block"></div>
      <div className="absolute bottom-20 -right-20 w-60 h-[500px] bg-[#2D5A27]/5 rounded-[3rem] -rotate-12 blur-md hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading 
          subtitle="What We Do" 
          title="Digital systems designed for impact."
          description="We provide comprehensive digital solutions that help organisations move from manual processes to real-time information management."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-slate-50 text-slate-900 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900 leading-tight">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Approach = () => {
  const steps = [
    { title: "Understand", desc: "Programme goals and user needs." },
    { title: "Assess", desc: "Existing data systems and workflows." },
    { title: "Design", desc: "Mobile and web-based data tools." },
    { title: "Develop", desc: "Databases, dashboards, and GIS." },
    { title: "Test", desc: "User feedback and refinement." },
    { title: "Deploy", desc: "Training, hosting, and support." }
  ];

  return (
    <section id="approach" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-field-green rounded-[3rem] p-12 md:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          
          <SectionHeading 
            light
            subtitle="Our Approach" 
            title="A process grounded in field reality."
            description="We begin by understanding the organisation and its environment before designing systems that fit."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center relative"
              >
                <div className="w-12 h-12 rounded-full border border-white/20 bg-white/10 flex items-center justify-center mx-auto mb-4 text-xl font-display font-bold">
                  {idx + 1}
                </div>
                <h4 className="text-lg font-bold mb-1">{step.title}</h4>
                <p className="text-xs text-white/60 leading-tight">{step.desc}</p>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-[1px] bg-white/10 -translate-x-1/2"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      tag: "Environmental",
      title: "Invasive Species Mobile Mapping",
      client: "RCMRD / SERVIR",
      year: "2016",
      desc: "A system to support field data collection and spreading analysis of invasive species for research and mitigation."
    },
    {
      tag: "Agriculture",
      title: "Frost Incident Reporting System",
      client: "Tea Cooperatives Kenya",
      year: "2016",
      desc: "Mobile reporting system for frost and invasive species to generate 72-hour agricultural forecasts."
    },
    {
      tag: "Environmental",
      title: "Environmental Incident Reporting",
      client: "NEMA Kenya",
      year: "2016",
      desc: "Public reporting of environmental law violations to support monitoring and enforcement processes."
    },
    {
      tag: "Marketing",
      title: "Spatial-Based Marketing System",
      client: "Etcetera Marketing",
      year: "2016",
      desc: "EEMS system applying location-based data to improve visibility of marketing and distribution operations."
    },
    {
      tag: "Healthcare",
      title: "CanceReg Reporting Application",
      client: "KEMRI Centre",
      year: "2015",
      desc: "National data collection application for reporting cancer cases to support surveillance and management."
    },
    {
      tag: "Monitoring",
      title: "4S@SCALE IMS Solution Design",
      client: "HIVOS Foundation",
      year: "2016",
      desc: "Comprehensive IMS design including real-time reporting, dashboards, and offline data collection."
    }
  ];

  return (
    <section id="projects" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <SectionHeading 
            subtitle="Selected Projects" 
            title="Real-world results for global challenges."
          />
          <button className="flex items-center gap-2 font-bold text-field-green hover:gap-3 transition-all mb-4">
            View All Experience <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 flex flex-col sm:flex-row gap-8 items-start shadow-sm"
            >
              <div className="w-16 h-16 bg-slate-50 flex-shrink-0 rounded-2xl flex items-center justify-center text-slate-800 font-display font-bold">
                {idx + 1}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-field-green bg-field-green/5 px-2 py-1 rounded">
                    {p.tag}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {p.year}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{p.title}</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed italic">Client: {p.client}</p>
                <p className="text-slate-600 leading-relaxed font-medium">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
    const reasons = [
      { t: "Practical", d: "Built for real operating environments and multi-partner programmes." },
      { t: "Configurable", d: "Adapt forms, indicators, and workflows without unnecessary redevelopment costs." },
      { t: "Scalable", d: "Supports multiple users, partners, locations, and reporting levels." },
      { t: "Insight-driven", d: "Focus on turning data into useful dashboards, maps, and reports." }
    ];

    return (
        <section id="impact" className="py-24 bg-white overflow-hidden relative">
            {/* Background design elements */}
            <div className="absolute inset-0 field-pattern opacity-20 pointer-events-none"></div>
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-stone-50 to-transparent"></div>
            
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-field-green/5 rounded-full blur-3xl"></div>
            <div className="absolute top-1/4 right-0 -translate-y-1/2 w-96 h-96 bg-tech-gold/5 rounded-full blur-3xl"></div>
            
            {/* Stylized App Element */}
            <motion.div 
               animate={{ y: [0, 15, 0] }} 
               transition={{ duration: 6, repeat: Infinity }}
               className="absolute top-10 right-20 w-32 h-64 bg-slate-900 rounded-3xl opacity-[0.03] rotate-12 hidden xl:block"
            ></motion.div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <SectionHeading 
                            subtitle="Value Proposal" 
                            title="Why organisations choose Glenwell."
                            description="We combine technical software development expertise with a deep understanding of field operations and data-driven decision-making."
                        />
                        
                        <div className="grid sm:grid-cols-2 gap-8">
                            {reasons.map((r, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-6 bg-slate-50 rounded-2xl border border-slate-100"
                                >
                                    <h4 className="font-bold text-lg mb-2 text-slate-900 flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-field-green" /> {r.t}
                                    </h4>
                                    <p className="text-sm text-slate-600 leading-relaxed">{r.d}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white shadow-2xl relative"
                    >
                         <h3 className="text-3xl font-bold mb-8 leading-tight">Technology that <span className="text-field-green">understands the field.</span></h3>
                         <div className="space-y-6 opacity-80 text-lg italic leading-relaxed">
                            <p>"At Glenwell, we build technology that understands the field. We help organisations transform data into evidence, evidence into decisions, and decisions into better outcomes for the communities they serve."</p>
                         </div>
                         <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-8">
                            <div>
                                <div className="text-sm font-bold uppercase tracking-widest text-field-green">Glenwell Ltd</div>
                                <div className="text-xs opacity-50">Evidence-informed development.</div>
                            </div>
                            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center rotate-12">
                                <Activity className="w-6 h-6 text-field-green" />
                            </div>
                         </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
  <footer className="bg-slate-900 text-white py-20 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-field-green rounded flex items-center justify-center text-white font-display font-bold">G</div>
            <span className="text-xl font-display font-bold tracking-tight">Glenwell <span className="opacity-70 font-normal">Ltd</span></span>
          </div>
          <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
            Technical software development expertise combined with a deep understanding of field operations, programme reporting, and beneficiary engagement.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-field-green transition-colors">
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-field-green transition-colors">
              <Database className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-field-green">Quick Links</h4>
          <ul className="space-y-4 text-slate-400">
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Solutions</a></li>
            <li><a href="#projects" className="hover:text-white transition-colors">Experience</a></li>
            <li><a href="#approach" className="hover:text-white transition-colors">Our Approach</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-field-green">Services</h4>
          <ul className="space-y-4 text-slate-400">
            <li><a href="#" className="hover:text-white transition-colors">Information Systems</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Mobile Collection</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Data Analytics</a></li>
            <li><a href="#" className="hover:text-white transition-colors">GIS Solutions</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500">
        <p>© 2026 Glenwell Ltd. Digital solutions for evidence-informed development.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

const InteractivePortfolio = () => {
  const [activeApp, setActiveApp] = useState<"mkulima" | "lulc">("mkulima");
  const [screenIndex, setScreenIndex] = useState(0);

  const portfolio = {
    mkulima: {
      name: "Mkulima Smart",
      subtitle: "Farmer & Supply Chain Management",
      color: "bg-[#8B5E3C]",
      accent: "text-[#8B5E3C]",
      btnColor: "bg-[#5D4037]",
      screens: [
        {
          title: "Splash Screen",
          content: (
            <div className="h-full relative overflow-hidden flex flex-col items-center justify-center p-8 text-center bg-stone-100">
               <img src="/input_file_0.png" alt="Field" className="absolute inset-0 w-full h-full object-cover opacity-20" />
               <motion.div 
                 animate={{ scale: [1, 1.1, 1] }} 
                 transition={{ repeat: Infinity, duration: 3 }}
                 className="relative w-24 h-24 rounded-full border-4 border-[#8B5E3C]/20 flex items-center justify-center mb-6 bg-white/40 backdrop-blur-sm"
               >
                 <Activity className="w-12 h-12 text-[#8B5E3C]" />
               </motion.div>
               <h3 className="relative text-2xl font-display font-bold text-slate-700">Mkulima Smart</h3>
            </div>
          )
        },
        {
          title: "User Login",
          content: (
            <div className="h-full flex flex-col p-6 bg-stone-50">
               <div className="flex-1 flex flex-col items-center justify-center">
                  <Activity className="w-12 h-12 text-[#8B5E3C] mb-4" />
                  <h3 className="text-xl font-bold text-slate-800 mb-8 font-display">User Login</h3>
                  <div className="w-full space-y-6">
                    <div className="border-b border-slate-300 pb-1">
                      <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-tight">E-mail Address</label>
                      <div className="text-sm text-slate-400 font-medium pb-1">E-mail Address</div>
                    </div>
                    <div className="border-b border-slate-300 pb-1">
                      <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-tight">Password</label>
                      <div className="text-sm text-slate-400 font-medium pb-1">Password</div>
                    </div>
                  </div>
               </div>
               <button className="bg-[#8B5E3C] text-white py-3 rounded-md font-bold text-sm shadow-md mb-3">Sign in</button>
               <button className="text-slate-600 text-xs font-bold text-center">Register</button>
            </div>
          )
        },
        {
          title: "Registration",
          content: (
            <div className="h-full flex flex-col bg-stone-50">
               <div className="bg-[#8B5E3C]/10 p-3 flex items-center gap-2 border-b border-[#8B5E3C]/20 text-[#8B5E3C]">
                  <Activity className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Mkulima Smart</span>
               </div>
               <div className="flex-1 p-5 overflow-y-auto">
                  <h3 className="text-xl font-bold text-slate-700 text-center mb-6">Register</h3>
                  <div className="space-y-4">
                    {[
                      { l: "Username", v: "Steve Firsake" },
                      { l: "Phone Number", v: "0717534281" },
                      { l: "E-mail Address", v: "firsake@gmail.com" },
                      { l: "Password", v: "*******" },
                      { l: "Repeat Password", v: "confirm password" },
                    ].map((f, i) => (
                      <div key={i} className="border-b border-slate-200 pb-1">
                        <label className="text-[10px] text-slate-400 font-bold block uppercase">{f.l}</label>
                        <div className="text-xs text-slate-800 font-medium">{f.v}</div>
                      </div>
                    ))}
                    <div className="border-b border-slate-200 pb-1">
                        <label className="text-[10px] text-slate-400 font-bold block uppercase">Country:</label>
                        <div className="text-xs text-slate-800 font-bold">Kenya</div>
                    </div>
                  </div>
               </div>
               <div className="p-4">
                  <button className="w-full py-3 bg-slate-700 text-white text-xs font-bold uppercase rounded shadow-lg">Register</button>
               </div>
            </div>
          )
        },
        {
          title: "Main Dashboard",
          content: (
            <div className="h-full flex flex-col bg-stone-100 relative overflow-hidden">
               <img src="/input_file_1.png" alt="Farmer" className="absolute top-0 right-0 w-40 h-40 object-cover opacity-10 rounded-bl-full" />
               <div className="relative bg-[#8B5E3C]/10 border-b border-[#8B5E3C]/20 p-3 flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-[#8B5E3C]/20 flex items-center justify-center text-[#8B5E3C]"><Activity className="w-4 h-4" /></div>
                 <span className="text-xs font-bold text-slate-700 uppercase">Mkulima Smart</span>
                 <Menu className="ml-auto w-4 h-4 text-slate-400" />
               </div>
               <div className="relative flex-1 p-4 flex flex-col items-center justify-center gap-4">
                  <div className="text-center mb-4">
                    <Globe className="w-14 h-14 text-[#8B5E3C]/40 mx-auto" />
                    <h3 className="text-lg font-bold text-slate-800">Mkulima Smart</h3>
                    <p className="text-[10px] italic text-slate-500">...map your world</p>
                  </div>
                  <div className="w-full space-y-2">
                    {["Collect Data", "Send Bulk Data", "View Location"].map((btn) => (
                      <button key={btn} className="w-full py-4 bg-slate-700 text-white text-xs font-bold rounded-sm border border-white/10 hover:bg-slate-800 transition-colors shadow-lg">
                        {btn}
                      </button>
                    ))}
                  </div>
               </div>
               <div className="bg-slate-800 text-[8px] text-white/50 text-center py-1 font-mono uppercase tracking-widest">Locator Status : Detected</div>
            </div>
          )
        },
        {
          title: "Status Verification",
          content: (
            <div className="h-full bg-slate-100 relative">
               {/* Background showing dashboard underneath */}
               <div className="opacity-40 pointer-events-none p-4 mt-8">
                  <div className="w-full h-10 bg-slate-300 rounded mb-2"></div>
                  <div className="w-full h-10 bg-slate-300 rounded mb-2"></div>
               </div>
               
               {/* Modal Overlay */}
               <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-4">
                  <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-slate-700 rounded-lg p-6 w-full shadow-2xl border border-white/10">
                     <h4 className="text-white text-sm font-bold mb-4">Farmer Status</h4>
                     <div className="flex mb-4">
                        <div className="flex-1 bg-[#8B5E3C]/40 border border-[#8B5E3C]/60 text-white text-[10px] font-bold py-2 text-center">Member</div>
                        <div className="flex-1 bg-white text-slate-400 text-[10px] font-bold py-2 text-center">Non member</div>
                     </div>
                     <div className="mb-6">
                        <label className="text-[10px] text-white font-bold block mb-1">Member No.</label>
                        <div className="bg-white p-2 text-xs text-slate-400 rounded">enter member number</div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <button className="border border-white/20 text-white text-[10px] font-bold py-2 rounded">Back</button>
                        <button className="border border-white/20 text-white text-[10px] font-bold py-2 rounded">OK</button>
                     </div>
                  </motion.div>
               </div>
            </div>
          )
        },
        {
          title: "Data Entry",
          content: (
            <div className="h-full flex flex-col bg-stone-50">
               <div className="bg-[#8B5E3C]/10 p-3 flex items-center gap-2 border-b border-[#8B5E3C]/20 text-[#8B5E3C]">
                  <Activity className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase">Mkulima Smart</span>
               </div>
               <div className="flex-1 p-5 overflow-y-auto">
                  <div className="text-center mb-4"><span className="text-xs font-bold text-slate-500 uppercase">Data Collection</span></div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400">Order No. :</label>
                      <div className="text-xs font-bold text-slate-800 border-b border-slate-200">1007</div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400">Member No.</label>
                      <div className="text-xs text-slate-400 border-b border-slate-200 italic">Specify</div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400">Farmer's Name</label>
                      <div className="text-xs text-slate-400 border-b border-slate-200 italic">Specify</div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400">Gender</label>
                      <div className="text-xs text-slate-800 font-bold border-b border-slate-200 flex justify-between p-1">SELECT <ChevronRight className="w-3 h-3 rotate-90" /></div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400">Year of Birth</label>
                      <div className="text-xs text-slate-400 border-b border-slate-200 italic">Year of Birth</div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400">Telephone Number</label>
                      <div className="text-xs text-slate-400 border-b border-slate-200 italic">Telephone Number</div>
                    </div>
                  </div>
               </div>
               <div className="p-4 grid grid-cols-2 gap-4 bg-white border-t border-slate-100">
                  <button className="py-2 bg-slate-500 text-white text-[10px] font-bold uppercase rounded-sm">Back</button>
                  <button className="py-2 bg-slate-700 text-white text-[10px] font-bold uppercase rounded-sm">Save</button>
               </div>
            </div>
          )
        }
      ]
    },
    lulc: {
      name: "LULC Mapper",
      subtitle: "Land Use & Land Cover Mapping",
      color: "bg-[#2D5A27]",
      accent: "text-[#2D5A27]",
      btnColor: "bg-[#1E3D1A]",
      screens: [
        {
          title: "User Login",
          content: (
            <div className="h-full flex flex-col p-6 bg-stone-50">
               <div className="flex-1 flex flex-col items-center justify-center">
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }}>
                    <Globe className="w-12 h-12 text-[#2D5A27] mb-4" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-800 mb-8 font-display">User Login</h3>
                  <div className="w-full space-y-6">
                    <div className="border-b border-[#2D5A27]/60 pb-1">
                      <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-tight">E-mail Address</label>
                      <div className="text-sm text-slate-300 font-medium pb-1">E-mail Address</div>
                    </div>
                    <div className="border-b border-[#2D5A27]/60 pb-1">
                      <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-tight">Password</label>
                      <div className="text-sm text-slate-300 font-medium pb-1">Password</div>
                    </div>
                  </div>
               </div>
               <button className="bg-[#99C54B] text-white py-3 rounded-md font-bold text-sm shadow-md mb-3">Sign in</button>
               <button className="text-slate-600 text-xs font-bold text-center">Register</button>
            </div>
          )
        },
        {
           title: "Account Setup",
           content: (
             <div className="h-full flex flex-col bg-stone-50">
                <div className="bg-[#2D5A27] text-white p-3 flex items-center gap-2">
                  <MapIcon className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase leading-none">LULC Mapper</span>
                </div>
                <div className="flex-1 p-5 overflow-y-auto">
                   <h3 className="text-xl font-bold text-slate-700 text-center mb-6">Register</h3>
                   <div className="space-y-4">
                     {[
                       { l: "Username", v: "Username" },
                       { l: "Phone Number", v: "07********" },
                       { l: "E-mail Address", v: "E-mail Address" },
                       { l: "Password", v: "password" },
                       { l: "Repeat Password", v: "confirm password" },
                     ].map((f, i) => (
                       <div key={i} className="border-b border-slate-300 pb-1">
                         <label className="text-[10px] text-slate-400 font-bold block uppercase">{f.l}</label>
                         <div className="text-sm text-slate-300">{f.v}</div>
                       </div>
                     ))}
                     <div className="border-b border-slate-300 pb-1">
                         <label className="text-[10px] text-slate-400 font-bold block uppercase">Country:</label>
                         <div className="text-sm text-slate-800 font-bold">Kenya</div>
                     </div>
                   </div>
                </div>
                <div className="p-4">
                   <button className="w-full py-3 bg-slate-700 text-white text-xs font-bold uppercase rounded shadow-lg">Register</button>
                </div>
             </div>
           )
        },
        {
          title: "Main Explorer",
          content: (
            <div className="h-full flex flex-col bg-stone-100">
               <div className="bg-[#2D5A27] text-white p-3 flex items-center gap-2">
                 <div className="w-8 h-8 rounded bg-white/20 flex items-center justify-center"><MapIcon className="w-4 h-4" /></div>
                 <span className="text-xs font-bold uppercase leading-none">LULC Mapper<br/><span className="text-[8px] opacity-60 normal-case font-normal">...land use mapper</span></span>
                 <Menu className="ml-auto w-4 h-4 text-white" />
               </div>
               <div className="flex-1 p-4 flex flex-col items-center justify-center gap-4">
                  <div className="text-center mb-4">
                    <div className="w-20 h-20 bg-white/50 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner border border-white/50">
                      <Globe className="w-10 h-10 text-[#2D5A27]/40" />
                    </div>
                  </div>
                  <div className="w-full space-y-3">
                    {["Collect Data", "Send Bulk Data", "View Location"].map((btn) => (
                      <button key={btn} className="w-full py-5 bg-[#99C54B] text-white text-xs font-bold rounded-md shadow-lg border border-white/20 hover:scale-[1.02] transition-transform">
                        {btn}
                      </button>
                    ))}
                  </div>
               </div>
               <div className="bg-slate-800 text-[8px] text-white/50 text-center py-1 font-mono uppercase tracking-widest">Locator Status : Scanning</div>
            </div>
          )
        },
        {
          title: "Field Data Capture",
          content: (
            <div className="h-full flex flex-col bg-stone-50">
               <div className="bg-[#2D5A27] text-white p-3 flex items-center gap-2">
                 <MapIcon className="w-4 h-4" />
                 <span className="text-xs font-bold uppercase">LULC Mapper</span>
               </div>
               <div className="flex-1 p-5 overflow-y-auto">
                  <div className="text-center mb-4"><span className="text-xs font-bold text-slate-500 uppercase">Data Collection</span></div>
                  <div className="space-y-5">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400">Land Cover :</label>
                      <div className="text-xs font-bold text-slate-800 border-b border-slate-300">Forest</div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400">Specify</label>
                      <div className="text-xs text-slate-300 border-b border-slate-300">Specify</div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500 font-sans">Location Description</label>
                      <div className="h-24 bg-white border border-slate-200 rounded p-2 text-[10px] text-slate-400 font-sans shadow-inner">Location Description</div>
                    </div>
                    <div>
                       <label className="text-[10px] uppercase font-bold text-slate-400 block mb-2">Scenario Photograph</label>
                       <div className="flex gap-4 items-end">
                         <div className="w-16 h-16 bg-slate-100 rounded border border-slate-200 flex items-center justify-center"><CheckCircle2 className="w-6 h-6 text-slate-300" /></div>
                         <button className="bg-slate-700 text-white px-4 py-3 rounded text-[10px] font-bold uppercase shadow-sm">Take Photo</button>
                       </div>
                    </div>
                  </div>
               </div>
               <div className="p-4 grid grid-cols-2 gap-4 bg-white border-t border-slate-100">
                  <button className="py-2 bg-slate-500 text-white text-[10px] font-bold uppercase rounded-sm shadow-md">Back</button>
                  <button className="py-2 bg-slate-700 text-white text-[10px] font-bold uppercase rounded-sm shadow-md">Save</button>
               </div>
            </div>
          )
        }
      ]
    }
  };

  const activeAppScreens = portfolio[activeApp].screens;

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="absolute left-0 bottom-0 w-1/2 h-1/2 opacity-10 pointer-events-none">
        <img src="/input_file_3.png" alt="Achievement Vision" className="w-full h-full object-cover rounded-tr-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            key={activeApp}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="z-10"
          >
            <div className="flex gap-4 mb-8">
              <button 
                onClick={() => { setActiveApp("mkulima"); setScreenIndex(0); }}
                className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${activeApp === "mkulima" ? "bg-[#8B5E3C] text-white shadow-xl scale-105" : "bg-slate-100 text-slate-500"}`}
              >
                Mkulima Smart
              </button>
              <button 
                onClick={() => { setActiveApp("lulc"); setScreenIndex(0); }}
                className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${activeApp === "lulc" ? "bg-[#2D5A27] text-white shadow-xl scale-105" : "bg-slate-100 text-slate-500"}`}
              >
                LULC Mapper
              </button>
            </div>

            <h2 className={`text-5xl font-bold mb-4 tracking-tight transition-colors duration-500 ${portfolio[activeApp].accent}`}>
              {portfolio[activeApp].name}
            </h2>
            <p className="text-xl text-slate-900 font-medium mb-6">{portfolio[activeApp].subtitle}</p>
            <p className="text-slate-600 leading-relaxed mb-8 max-w-xl">
              This application was designed to support field teams with robust, offline-capable interactions. 
              The interface prioritizes high touch-targets, clear readability under field conditions, 
              and structured data capture aligned with organizational reporting needs.
            </p>

            <div className="flex flex-col gap-4 text-sm font-medium text-slate-500">
               <div className="flex items-center gap-3">
                 <CheckCircle2 className={`w-5 h-5 ${portfolio[activeApp].accent}`} />
                 <span>Offline Data Retention</span>
               </div>
               <div className="flex items-center gap-3">
                 <CheckCircle2 className={`w-5 h-5 ${portfolio[activeApp].accent}`} />
                 <span>High-Precision GPS Integration</span>
               </div>
               <div className="flex items-center gap-3">
                 <CheckCircle2 className={`w-5 h-5 ${portfolio[activeApp].accent}`} />
                 <span>Multi-Language Support (English/Swahili)</span>
               </div>
            </div>

            <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100 sm:w-fit">
               <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Interactive Guide</div>
               <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {activeAppScreens.map((_, i) => (
                      <button 
                        key={i} 
                        onClick={() => setScreenIndex(i)}
                        className={`w-8 h-8 rounded-full border-2 border-white text-[10px] font-bold flex items-center justify-center transition-all ${screenIndex === i ? portfolio[activeApp].color + " text-white scale-110" : "bg-slate-200 text-slate-500"}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <button 
                     onClick={() => setScreenIndex((screenIndex + 1) % activeAppScreens.length)}
                     className="text-slate-900 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all p-2"
                  >
                    Next Screen <ChevronRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </motion.div>

          {/* Interactive Phone Mockup */}
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-slate-900 opacity-5 data-grid scale-150 rotate-12"></div>
            
            {/* Ghostly UI elements in background */}
            <motion.div 
              animate={{ y: [0, -20, 0], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 7, repeat: Infinity }}
              className="absolute -left-20 top-40 w-40 p-4 bg-white rounded-xl shadow-lg border border-slate-100 hidden 2xl:block"
            >
              <div className="h-2 w-1/2 bg-slate-100 rounded mb-2"></div>
              <div className="h-8 w-full bg-slate-50 rounded"></div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 20, 0], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 9, repeat: Infinity, delay: 1 }}
              className="absolute -right-20 bottom-40 w-40 p-4 bg-white rounded-xl shadow-lg border border-slate-100 hidden 2xl:block"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 rounded bg-field-green/20"></div>
                <div className="h-2 w-12 bg-slate-100 rounded"></div>
              </div>
              <div className="h-4 w-full bg-slate-50 rounded"></div>
            </motion.div>

            <motion.div
              layout
              initial={{ rotateY: -10, scale: 0.9, opacity: 0 }}
              animate={{ rotateY: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <div className="w-[300px] h-[600px] bg-slate-950 rounded-[3rem] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-slate-800 relative overflow-hidden">
                {/* Internal UI */}
                <div className="w-full h-full rounded-[2.2rem] bg-white overflow-hidden relative flex flex-col">
                  {/* Status Bar */}
                  <div className="px-6 py-2 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                    <span>12:45</span>
                    <div className="w-20 h-5 bg-black rounded-full absolute left-1/2 -translate-x-1/2 top-1"></div>
                    <div className="flex gap-1 items-center">
                      <div className="w-3 h-3 border border-slate-300 rounded-sm"></div>
                      <Globe className="w-2 h-2" />
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeApp}-${screenIndex}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex-1 h-full"
                    >
                      {activeAppScreens[screenIndex].content}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Device Reflections */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 via-transparent to-transparent"></div>
              </div>
              
              {/* Screen Label */}
              <div className="absolute -right-24 top-20 hidden xl:block">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-[1px] bg-slate-200"></div>
                    <div>
                       <div className="text-[10px] font-bold text-field-green uppercase tracking-widest">{activeApp === "mkulima" ? "Mkulima App" : "LULC App"}</div>
                       <div className="text-xl font-bold text-slate-900">{activeAppScreens[screenIndex].title}</div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <InteractivePortfolio />
      <Approach />
      <Projects />
      <WhyUs />
      <Footer />
    </div>
  );
}
