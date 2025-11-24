import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  Phone,
  MapPin,
  Shield,
  Award,
  Clock,
  Star,
  ChevronRight,
  Users,
  BookOpen,
  Mail,
  MessageSquare,
  Calendar,
  ArrowRight,
  Zap,
  Wind,
  Home as HomeIcon, // Renamed to avoid conflict with Home component
  Wrench,
  FileCheck,
  TrendingUp,
  Quote,
  Play,
} from "lucide-react";
import Marquee from "@/components/Marquee";

const DEFAULT_PHONE = "(689) 273-0135";
const TEL_LINK = "tel:+16892730135";

const servicesList = [
  {
    title: "Mobile Home Leveling & Re-leveling",
    description:
      "Ensure perfect balance and long-term stability with precision leveling and re-leveling solutions.",
    path: "/services/leveling",
    icon: HomeIcon, // Updated to use renamed icon
    color: "bg-blue-500",
  },
  {
    title: "Ground Anchors Installation",
    description:
      "Engineered anchoring systems to keep your home safe during high wind events and storms.",
    path: "/services/ground-anchors",
    icon: Wind,
    color: "bg-green-500",
  },
  {
    title: "Tie-Down Systems",
    description:
      "High-performance storm-rated tie-down installations fully compliant with Florida codes.",
    path: "/services/tie-down",
    icon: Shield,
    color: "bg-purple-500",
  },
  {
    title: "Foundation Support",
    description:
      "Durable pier-and-block foundation systems for long-lasting structural integrity.",
    path: "/services/foundation",
    icon: Wrench,
    color: "bg-orange-500",
  },
  {
    title: "Skirting Installation",
    description:
      "Attractive, durable skirting options that protect and insulate your mobile home.",
    path: "/services/skirting",
    icon: HomeIcon, // Updated to use renamed icon
    color: "bg-pink-500",
  },
  {
    title: "Crawl Space Stabilization",
    description:
      "Advanced crawl space solutions that prevent settling and moisture damage.",
    path: "/services/crawl-space",
    icon: Zap,
    color: "bg-indigo-500",
  },
];

const countiesList = [
  "Polk County",
  "Lake County",
  "Volusia County",
  "Sumter County",
  "Orange County",
  "Hillsborough County",
  "Osceola County",
  "Manatee County",
];

const featuresList = [
  { icon: Shield, title: "Licensed & Insured", description: "Fully certified contractors" },
  { icon: Award, title: "Expert Technicians", description: "Decades of combined experience" },
  { icon: Clock, title: "Fast Response", description: "Quick scheduling available" },
  { icon: Star, title: "Quality Guaranteed", description: "100% satisfaction promise" },
];

const testimonials = [
  {
    name: "Karen M.",
    location: "Winter Haven, FL",
    quote:
      "They leveled our home precisely and explained every step. Professional from call to finish.",
    rating: 5,
  },
  {
    name: "Miguel R.",
    location: "Orlando, FL",
    quote:
      "Great communication, fast scheduling, and the team left the site cleaner than they found it.",
    rating: 5,
  },
  {
    name: "Tina L.",
    location: "Polk County, FL",
    quote:
      "Excellent workmanship — we felt safe during windy season after anchors were installed.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "Are you licensed to work in Florida on manufactured homes?",
    a: "Yes — we are fully licensed, insured, and familiar with Florida building codes for manufactured and mobile homes.",
  },
  {
    q: "How quickly can I get a free estimate?",
    a: "Most estimates are scheduled within 48 hours depending on availability; emergency requests can be handled faster.",
  },
  {
    q: "Do you offer financing options?",
    a: "We partner with local providers for flexible financing; ask our team for details during your estimate.",
  },
];

const team = [
  { name: "Carlos Rivera", role: "Lead Technician", bio: "20+ years in manufactured home services." },
  { name: "Samantha Lee", role: "Project Manager", bio: "Focused on quality, safety, and client care." },
  { name: "Omar Patel", role: "Site Supervisor", bio: "Ensures timely delivery and code compliance." },
];

const stats = [
  { value: "500+", label: "Happy Customers" },
  { value: "15+", label: "Years Experience" },
  { value: "8", label: "Counties Served" },
  { value: "100%", label: "Satisfaction" },
];

/* -------------------------------------------------------------------------- */
/* ---------------------------- Small Subcomponents ------------------------- */
/* -------------------------------------------------------------------------- */

const Badge = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`inline-flex items-center gap-2 bg-white/10 text-white/95 px-3 py-1 rounded-full text-sm font-medium ${className}`}>
    {children}
  </span>
);

const SectionHeader = ({ title, subtitle, center = true }: { title: string; subtitle?: string; center?: boolean }) => (
  <div className={`mb-12 ${center ? "text-center" : ""}`}>
    <h2 className="text-3xl md:text-4xl font-extrabold">{title}</h2>
    {subtitle && <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

const IconBox = ({ Icon, title, description, color = "primary" }: { Icon: any; title: string; description: string; color?: string }) => (
  <Card className="rounded-2xl p-0 border-0 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
    <CardContent className="pt-6 pb-8 text-center relative">
      <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center bg-${color}/10 mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`h-8 w-8 text-${color}`} />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

const StatCard = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="text-4xl font-bold text-primary mb-2">{value}</div>
    <div className="text-muted-foreground">{label}</div>
  </div>
);

const TestimonialCard = ({ name, location, quote, rating, isActive }: any) => (
  <Card className={`rounded-2xl p-6 border-0 shadow-lg transition-all duration-500 ${isActive ? "scale-105 shadow-xl" : "opacity-70 scale-95"}`}>
    <CardContent className="p-0">
      <div className="flex mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <Quote className="h-8 w-8 text-primary/20 mb-4" />
      <p className="text-muted-foreground mb-4 italic">"{quote}"</p>
      <div>
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-muted-foreground">{location}</p>
      </div>
    </CardContent>
  </Card>
);

/* -------------------------------------------------------------------------- */
/* --------------------------------- Page ---------------------------------- */
/* -------------------------------------------------------------------------- */

const Home = () => { // Renamed from Home to HomePage to avoid conflict
  const [email, setEmail] = useState("");
  const [selectedTestimonial, setSelectedTestimonial] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setSelectedTestimonial((s) => (s + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % servicesList.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen antialiased text-slate-900 bg-gradient-to-b from-white to-gray-50">
      {/* Marquee */}
      <div className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled ? "shadow-md" : ""}`}>
        <Marquee />
      </div>

      {/* HERO */}
      <header ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600"
            alt="Mobile Home Services"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          
          {/* Animated Elements */}
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-36 h-36 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="section-container relative z-10 py-28">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="flex items-center gap-3 mb-5">
                <Badge>
                  <Shield className="h-4 w-4" /> Licensed • Insured
                </Badge>
                <Badge>
                  <Award className="h-4 w-4" /> 15+ Years Experience
                </Badge>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg">
                Florida's Premium Mobile & Manufactured Home Contractors
              </h1>

              <p className="max-w-2xl text-lg md:text-xl opacity-95 mb-8">
                Leveling • Anchoring • Skirting • Retrofitting • Crawl Space • Foundation — handled with precision,
                speed, and unmatched safety standards.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a href={TEL_LINK} className="w-full sm:w-auto">
                  <Button className="bg-white text-primary hover:bg-white/95 px-8 py-4 rounded-2xl shadow-xl gap-3 flex items-center transition-all hover:scale-105">
                    <Phone className="h-5 w-5" /> Call Now: {DEFAULT_PHONE}
                  </Button>
                </a>

                <Link to="/contact" className="w-full sm:w-auto">
                  <Button className="w-full border border-white/40 text-white hover:bg-white/10 rounded-xl px-4 py-3 transition-all hover:scale-105">
                    Get Free Estimate
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap gap-3 mb-10">
                {countiesList.map((c) => (
                  <span key={c} className="px-3 py-1 bg-white/10 text-white rounded-full text-sm hover:bg-white/20 transition-colors">
                    {c}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                  <StatCard key={idx} value={stat.value} label={stat.label} />
                ))}
              </div>
            </div>

            {/* Right card: Quick form + stats */}
            <aside className="bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl text-white">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Request Your Free On-site Estimate</h3>
                <p className="text-white/80 mb-6">No-obligation, transparent pricing and fast scheduling.</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl">
                  <div className="rounded-full bg-white/10 p-2">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Central Florida Coverage</div>
                    <div className="text-xs text-white/80">8 counties served • Fast response</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl">
                  <div className="rounded-full bg-white/10 p-2">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Quick Scheduling</div>
                    <div className="text-xs text-white/80">Most estimates within 48 hours</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl">
                  <div className="rounded-full bg-white/10 p-2">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Quality Guaranteed</div>
                    <div className="text-xs text-white/80">Pride in workmanship — satisfaction promise</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href={TEL_LINK}>
                  <Button className="w-full bg-white text-primary px-4 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 transition-all">
                    <Phone className="h-4 w-4" /> Call Now
                  </Button>
                </a>

                <Link to="/contact">
                  <Button className="w-full border border-white/40 text-white hover:bg-white/10 rounded-xl px-4 py-3 transition-all">
                    Request Estimate
                  </Button>
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="flex items-center justify-center gap-2 text-sm text-white/70">
                  <FileCheck className="h-4 w-4" />
                  <span>Free, no-obligation estimates</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* FEATURES GRID */}
      <section className="section-container py-20">
        <SectionHeader
          title="Why Choose Our Services"
          subtitle="Built around safety, speed, and lasting results — everything homeowners need."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresList.map((f, i) => (
            <IconBox key={i} Icon={f.icon} title={f.title} description={f.description} />
          ))}
        </div>
      </section>

      {/* SERVICES DETAILED */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20">
        <div className="section-container">
          <SectionHeader title="Comprehensive Mobile Home Services" subtitle="Full-service solutions for every manufactured home need." />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              {servicesList.map((s, i) => (
                <div
                  key={i}
                  className={`p-6 rounded-2xl bg-white shadow-lg border cursor-pointer transition-all duration-300 ${
                    activeService === i ? "scale-105 shadow-xl border-primary" : "hover:shadow-md"
                  }`}
                  onClick={() => setActiveService(i)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full ${s.color} bg-opacity-10 flex items-center justify-center flex-shrink-0`}>
                      <s.icon className={`h-6 w-6 ${s.color.replace('bg-', 'text-')}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                      <p className="text-muted-foreground mb-3">{s.description}</p>
                      <Link to={s.path}>
                        <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                          Learn More <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="sticky top-24">
                <Card className="rounded-2xl overflow-hidden shadow-xl">
                  <div className="aspect-video relative">
                    <img
                      src={`https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkGeDUvFLxU_SMI32iQ-KduOQL6e2Lxdr-3Q&s`}
                      alt={servicesList[activeService].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-2xl font-bold mb-2">{servicesList[activeService].title}</h3>
                      <p className="text-white/90 mb-4">{servicesList[activeService].description}</p>
                      <Link to={servicesList[activeService].path}>
                        <Button className="bg-white text-primary hover:bg-white/90">
                          Get Quote
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>

                <div className="mt-6 p-6 bg-white rounded-2xl shadow-lg">
                  <h4 className="text-lg font-semibold mb-4">Service Benefits</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Licensed and insured technicians</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Compliance with Florida building codes</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Warranty on all workmanship</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">Free, no-obligation estimates</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-container py-20">
        <SectionHeader
          title="Our Simple Process"
          subtitle="From inspection to completion, we make the process straightforward and stress-free."
        />

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 h-full">
                <div className="flex items-center justify-center w-16 h-16 bg-primary text-white rounded-full text-2xl font-bold mb-6 mx-auto">
                  1
                </div>
                <h3 className="text-xl font-semibold text-center mb-4">Free Inspection</h3>
                <p className="text-muted-foreground text-center">
                  We assess your mobile home issues and identify the root cause with a thorough on-site evaluation.
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                <ArrowRight className="h-8 w-8 text-primary" />
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 h-full">
                <div className="flex items-center justify-center w-16 h-16 bg-primary text-white rounded-full text-2xl font-bold mb-6 mx-auto">
                  2
                </div>
                <h3 className="text-xl font-semibold text-center mb-4">Custom Solution</h3>
                <p className="text-muted-foreground text-center">
                  We design a tailored solution to address your specific needs and provide a transparent quote.
                </p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                <ArrowRight className="h-8 w-8 text-primary" />
              </div>
            </div>

            <div>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 h-full">
                <div className="flex items-center justify-center w-16 h-16 bg-primary text-white rounded-full text-2xl font-bold mb-6 mx-auto">
                  3
                </div>
                <h3 className="text-xl font-semibold text-center mb-4">Professional Installation</h3>
                <p className="text-muted-foreground text-center">
                  Our certified technicians implement the solution with precision and attention to detail.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="/contact">
              <Button className="px-8 py-4 rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all">
                Schedule Your Free Inspection
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="gradient-primary text-white py-20">
        <div className="section-container">
          <SectionHeader title="What Our Customers Say" subtitle="Real feedback from homeowners we've helped across Central Florida." />

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {testimonials.map((testimonial, idx) => (
                <TestimonialCard
                  key={idx}
                  {...testimonial}
                  isActive={selectedTestimonial === idx}
                  onClick={() => setSelectedTestimonial(idx)}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-3">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === selectedTestimonial ? "bg-white w-8" : "bg-white/30"
                  }`}
                  aria-label={`Show testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER */}
      <section className="section-container py-20">
        <SectionHeader title="See Our Work" subtitle="Before and after examples of our mobile home services." />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              before: "/before.png",
              after: "/after.png",
              title: "Complete Home Leveling",
            },
            {
              before: "/before1.png",
              after: "/after1.png",
              title: "Skirting Installation",
            },
            {
              before: "before2.png",
              after: "after2.png",
              title: "Anchoring System",
            },
          ].map((item, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-all">
              <div className="relative">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src={item.before} alt="Before" className="w-full h-40 object-cover" />
                    <div className="absolute bottom-0 left-0 bg-red-600 text-white px-2 py-1 text-sm font-medium">
                      Before
                    </div>
                  </div>
                  <div className="relative">
                    <img src={item.after} alt="After" className="w-full h-40 object-cover" />
                    <div className="absolute bottom-0 right-0 bg-green-600 text-white px-2 py-1 text-sm font-medium">
                      After
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <Link to="/gallery" className="inline-flex items-center text-primary mt-2">
                  View More Projects <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ & CONTACT */}
      <section className="bg-gray-50 py-20">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeader title="Frequently Asked Questions" subtitle="Short answers to common homeowner concerns." />
              <div className="space-y-4">
                {faqs.map((f, i) => (
                  <details key={i} className="group p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all">
                    <summary className="flex items-center justify-between cursor-pointer font-medium">
                      {f.q}
                      <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
                    </summary>
                    <div className="mt-3 text-muted-foreground">{f.a}</div>
                  </details>
                ))}
              </div>
            </div>

            <aside className="rounded-2xl p-8 bg-white shadow-lg">
              <h3 className="text-2xl font-semibold mb-2">Get In Touch</h3>
              <p className="text-muted-foreground mb-6">Have questions? Ready to schedule your free estimate? Contact us today.</p>

              <div className="space-y-4 mb-6">
                <a href={TEL_LINK} className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Call Us</div>
                    <div className="text-sm text-muted-foreground">{DEFAULT_PHONE}</div>
                  </div>
                </a>

                <Link to="/contact" className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Email Us</div>
                    <div className="text-sm text-muted-foreground">info@example.com</div>
                  </div>
                </Link>

                <Link to="/contact" className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">Schedule Online</div>
                    <div className="text-sm text-muted-foreground">Book your free estimate</div>
                  </div>
                </Link>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-medium">Business Hours</span>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>Monday - Friday: 8:00 AM - 6:00 PM</div>
                  <div>Saturday: 9:00 AM - 4:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>


      {/* BLOG CTA */}
      <section className="bg-gray-50 py-20">
        <div className="section-container">
          <SectionHeader title="Resources & Tips" subtitle="Expert advice to keep your manufactured home safe and efficient." />

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-all group">
              <div className="aspect-video relative">
                <img
                  src="/blog1.png"
                  alt="Blog post"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="inline-block px-3 py-1 bg-primary/80 rounded-full text-xs font-medium mb-2">Safety</span>
                  <h3 className="text-xl font-semibold">How to Prepare for Hurricane Season</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">Essential steps to protect your manufactured home during severe weather events in Florida.</p>
                <Link to="/blog/hurricane-prep" className="inline-flex items-center text-primary font-medium">
                  Read More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-all group">
              <div className="aspect-video relative">
                <img
                  src="/blog2.png"
                  alt="Blog post"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="inline-block px-3 py-1 bg-primary/80 rounded-full text-xs font-medium mb-2">Maintenance</span>
                  <h3 className="text-xl font-semibold">Skirting Options Compared</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">Materials, insulation values, and costs explained to help you make the right choice.</p>
                <Link to="/blog/skirting-options" className="inline-flex items-center text-primary font-medium">
                  Read More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-all group">
              <div className="aspect-video relative">
                <img
                  src="/blog3.png"
                  alt="Blog post"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="inline-block px-3 py-1 bg-primary/80 rounded-full text-xs font-medium mb-2">Inspection</span>
                  <h3 className="text-xl font-semibold">When to Re-level Your Home</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">Signs of settling and the optimal timing for re-leveling your manufactured home.</p>
                <Link to="/blog/re-leveling-guide" className="inline-flex items-center text-primary font-medium">
                  Read More <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-10">
            <Link to="/blog">
              <Button variant="outline" className="px-8 py-3 rounded-xl">
                View All Resources
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="gradient-primary text-white py-20">
        <div className="section-container max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="text-3xl font-bold mb-4">Stay Informed</h3>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Subscribe for seasonal tips, maintenance reminders, and exclusive discounts on our services.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEmail("");
              alert("Thanks for subscribing! (demo)");
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="rounded-lg p-4 flex-1 text-gray-900"
            />
            <Button type="submit" className="px-8 py-4 rounded-lg bg-white text-primary hover:bg-white/90 transition-all">
              <Mail className="h-4 w-4 mr-2" /> Subscribe
            </Button>
          </form>

          <p className="text-sm text-white/70 mt-4">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-xl font-bold mb-4">Central Florida Level Up</h4>
              <p className="text-gray-400 mb-6">
                Expert mobile & manufactured home services across Central Florida. Licensed, insured, and trusted.
              </p>

              <div className="flex items-center gap-3 mb-6">
                <a href={TEL_LINK} className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors">
                  <Phone className="h-5 w-5" /> {DEFAULT_PHONE}
                </a>
              </div>

              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Mail className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                  <MessageSquare className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h5 className="font-semibold text-lg mb-4">Services</h5>
              <ul className="space-y-3">
                {servicesList.slice(0, 4).map((s, i) => (
                  <li key={i}>
                    <Link to={s.path} className="text-gray-400 hover:text-white transition-colors">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-lg mb-4">Resources</h5>
              <ul className="space-y-3">
                <li>
                  <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                    Blog & Tips
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-gray-400 hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="text-gray-400 hover:text-white transition-colors">
                    Project Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-lg mb-4">Service Areas</h5>
              <div className="flex flex-wrap gap-2">
                {countiesList.map((c) => (
                  <span key={c} className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Central Florida Level Up — All rights reserved.</p>
            <div className="flex justify-center gap-6 mt-4 text-sm">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home; // Export as HomePage instead of Home