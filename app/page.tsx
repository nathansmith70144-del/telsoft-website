"use client"
import { motion, useScroll } from "framer-motion"
import Image from "next/image"
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Globe,
  PenTool,
  MonitorSmartphone,
  LayoutDashboard,
} from "lucide-react"
import { MessageCircle } from "lucide-react";
import {
  Zap,
  ShieldCheck,
  Palette,
  Rocket,
  Headphones,
  Cpu
} from "lucide-react";
const features = [
  {
    title: "Real Estate POS",
    desc: "Complete booking, payments, plots, and client management system."
  },
  {
    title: "SaaS Platforms",
    desc: "Modern cloud-based software products built for scale."
  },
  {
    title: "Business Automation",
    desc: "Automate operations, workflows, reports, and team management."
  },
  {
    title: "UI/UX Design",
    desc: "Premium interfaces focused on conversion and user experience."
  },
]

export default function Home() {
const [loading, setLoading] = useState(true);
const [position, setPosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
useEffect(() => {
  const moveCursor = (e: MouseEvent) => {
    setPosition({
      x: e.clientX,
      y: e.clientY,
    });
  };

  window.addEventListener("mousemove", moveCursor);

  return () => {
    window.removeEventListener("mousemove", moveCursor);
  };
}, []);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2500);

  return () => clearTimeout(timer);
}, []);
  
  return (
    
    <main className="bg-[#030712] text-white overflow-hidden min-h-screen">
      <motion.div
  className="fixed top-0 left-0 right-0 h-[3px] bg-blue-500 z-[99999] origin-left"
  style={{ scaleX: scrollYProgress }}
/>
      return (
    <motion.div
  className="fixed top-0 left-0 w-12 h-12 rounded-full bg-blue-600/40 blur-2xl pointer-events-none z-[9999]"
  animate={{
    x: position.x - 40,
    y: position.y - 40,
  }}
  transition={{
    type: "spring",
    stiffness: 300,
    damping: 20,
  }}
/>
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-blue-500 z-[9999] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
)
<AnimatePresence>

  {loading && (

    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100000] flex items-center justify-center bg-[#030712]"
    >

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        className="flex flex-col items-center"
      >

        <Image
          src="/images/logo.png"
          alt="TELSOFT"
          width={180}
          height={180}
          className="w-40 h-auto"
        />

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{
            duration: 1.5,
            delay: 0.5,
          }}
          className="h-[3px] bg-blue-500 rounded-full mt-8"
        />

      </motion.div>

    </motion.div>

  )}

</AnimatePresence>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-3xl border-b border-white/10 background: black/30">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <h1 className="text-3xl font-black tracking-tight">
            TELSOFT
          </h1>

          <nav className="hidden md:flex items-center gap-10 text-slate-300">
            <a href="#features" className="hover:text-white transition">
              Features
            </a>

            <a href="#product" className="hover:text-white transition">
              Product
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>

          <button className="bg-blue-600 hover:bg-blue-500 transition px-7 py-3 rounded-2xl font-semibold shadow-[0_0_40px_rgba(37,99,235,0.5)]">
            Book Demo
          </button>

        </div>
      </header>


      {/* HERO */}
      <section className="relative pt-40 pb-28 px-6">
        <div className="absolute inset-0 overflow-hidden">

  <div className="absolute top-[-120px] left-[-120px] w-[420px] h-[420px] bg-blue-500/20 rounded-full blur-[140px] animate-pulse" />

  <div className="absolute bottom-[-150px] right-[-120px] w-[420px] h-[420px] bg-cyan-500/10 rounded-full blur-[160px] animate-pulse" />

  <div className="absolute top-[40%] left-[45%] w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[120px]" />

</div>

       {/* GRID BACKGROUND */}
       <div className="absolute inset-0 overflow-hidden">

  {[...Array(15)].map((_, i) => (
  <div
    key={i}
    className="absolute w-1 h-1 bg-blue-400/40 rounded-full animate-pulse"
    style={{
      top: `${(i * 7) % 100}%`,
      left: `${(i * 13) % 100}%`,
      animationDuration: `${2 + i * 0.3}s`,
    }}
  />
))}

</div>
<div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:80px_80px]" />
<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_60%)]" />
{/* BLUE GLOW */}
<div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-blue-500/20 blur-[160px] rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.25),transparent_40%)]" />

        <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">

          <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
            <div className="inline-flex items-center px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-sm tracking-wide">
              Modern Software Studio
            </div>

            <h1 className="mt-10 text-6xl md:text-8xl font-black leading-[0.95] tracking-tight">
              We Build
              <span className="text-blue-500 block">
                Digital Products
              </span>
              For The Future.
            </h1>

            <p className="mt-10 text-xl text-slate-400 leading-relaxed max-w-xl">
              TELSOFT helps startups and businesses create modern
              websites, scalable SaaS products, and premium digital
              experiences.
            </p>

            <div className="mt-12 flex flex-wrap gap-5 justify-center">

             <button className="group relative overflow-hidden bg-blue-600 hover:bg-blue-500 transition-all duration-500 px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 shadow-[0_0_50px_rgba(37,99,235,0.45)] hover:shadow-[0_0_80px_rgba(37,99,235,0.7)]">

  <span className="relative z-10">
    Book Demo
  </span>

  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000" />

</button>

            </div>
          
          </motion.div>
           <section className="relative z-10 max-w-6xl mx-auto px-6 mt-20">

</section>
</div>
      </section>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

  <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 text-center hover:border-blue-500/40 transition-all">
    <h3 className="text-5xl font-bold text-white">200+</h3>
    <p className="mt-3 text-gray-300">Active Clients</p>
  </div>

  <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 text-center hover:border-blue-500/40 transition-all">
    <h3 className="text-5xl font-bold text-white">50+</h3>
    <p className="mt-3 text-gray-300">Projects Delivered</p>
  </div>

  <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 text-center hover:border-blue-500/40 transition-all">
    <h3 className="text-5xl font-bold text-white">99%</h3>
    <p className="mt-3 text-gray-300">System Reliability</p>
  </div>

  <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 text-center hover:border-blue-500/40 transition-all">
    <h3 className="text-5xl font-bold text-white">24/7</h3>
    <p className="mt-3 text-gray-300">Support Available</p>
  </div>

</div>

{/* TESTIMONIALS */}

<section className="relative py-24 px-6 overflow-hidden">

  <div className="max-w-7xl mx-auto">

    <div className="text-center">

      <p className="text-blue-400 tracking-[0.3em] uppercase text-sm">
        Testimonials
      </p>

      <h2 className="mt-6 text-5xl md:text-7xl font-black tracking-tight">
        Trusted By
        <span className="block text-blue-500">
          Growing Businesses.
        </span>
      </h2>

    </div>

    <div className="grid lg:grid-cols-3 gap-8 mt-24">

      {[
        {
          name: "Ali Raza",
          role: "Real Estate Agency",
          text: "TELSOFT completely transformed our booking and payment management system. Everything is now automated and faster.",
        },

        {
          name: "Usman Developers",
          role: "Property Management",
          text: "Professional UI, powerful features, and excellent support. TELSOFT helped us scale operations smoothly.",
        },

        {
          name: "Ahmed Group",
          role: "Housing Society",
          text: "One of the best SaaS solutions we’ve used. Reports, commissions, and client handling became effortless.",
        },
      ].map((item, i) => (

        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: i * 0.2 }}
          viewport={{ once: true }}
          className="rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/40 transition-all duration-500"
        >

          <div className="flex items-start gap-4">

            <div className="w-14 h-14 rounded-full bg-blue-500/20 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-lg">
              {item.name.charAt(0)}
            </div>

            <div>

              <h3 className="font-semibold text-lg">
                {item.name}
              </h3>

              <p className="text-slate-400 text-sm">
                {item.role}
              </p>

            </div>

          </div>

          <p className="mt-8 text-slate-300 leading-relaxed">
            “{item.text}”
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>
      {/* FEATURES */}
      <section id="features" className="relative py-32 px-6">

  <div className="max-w-7xl mx-auto">

    <div className="text-center">

      <p className="text-blue-400 tracking-[0.3em] uppercase text-sm">
        Powerful Features
      </p>

      <h2 className="mt-6 text-5xl md:text-7xl font-black tracking-tight leading-tight">
        Everything You Need
        <span className="block text-blue-500">
          In One System.
        </span>
      </h2>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

      {features.map((feature, i) => (

        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          viewport={{ once: true }}
          className="group rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all duration-500"
        >

          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">

            {i === 0 && <LayoutDashboard className="w-7 h-7 text-blue-400" />}

            {i === 1 && <MonitorSmartphone className="w-7 h-7 text-blue-400" />}

            {i === 2 && <Globe className="w-7 h-7 text-blue-400" />}

            {i === 3 && <PenTool className="w-7 h-7 text-blue-400" />}

          </div>

          <h3 className="mt-6 text-2xl font-bold">
            {feature.title}
          </h3>

          <p className="mt-4 text-slate-400 leading-relaxed">
            {feature.desc}
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>
      <motion.section
  id="product"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
   className="py-32 px-6 border-t border-white/5">

        <div className="max-w-7xl mx-auto">

          <div className="text-center">

            <p className="text-blue-400 uppercase tracking-[0.3em] text-sm">
               Our Powerful Products
            </p>

          </div>


          <div className="mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* WEB */}
            <div className="group p-8 rounded-[32px] border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-2">

              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/20 flex items-center justify-center">
                <Globe className="text-blue-400 w-8 h-8" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Web Development
              </h3>

              <p className="mt-4 text-slate-400 leading-relaxed">
                High-performance modern websites built with scalable technologies.
              </p>

            </div>


            {/* GRAPHIC */}
            <div className="group p-8 rounded-[32px] border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-2">

              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/20 flex items-center justify-center">
                <PenTool className="text-blue-400 w-8 h-8" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                Graphic Design
              </h3>

              <p className="mt-4 text-slate-400 leading-relaxed">
                Premium branding, social creatives, and visual identity systems.
              </p>

            </div>


            {/* UI UX */}
            <div className="group p-8 rounded-[32px] border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-2">

              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/20 flex items-center justify-center">
                <MonitorSmartphone className="text-blue-400 w-8 h-8" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                UI/UX Design
              </h3>

              <p className="mt-4 text-slate-400 leading-relaxed">
                Futuristic interfaces designed for usability and premium feel.
              </p>

            </div>


            {/* SAAS */}
            <div className="group p-8 rounded-[32px] border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-2">

              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/20 flex items-center justify-center">
                <LayoutDashboard className="text-blue-400 w-8 h-8" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                SaaS Products
              </h3>

              <p className="mt-4 text-slate-400 leading-relaxed">
                Cloud-based automation systems for modern businesses.
              </p>

            </div>

          </div>

        </div>
</motion.section>
{/* WHY CHOOSE US */}

<section className="relative py-32 px-6">

  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-20">

      <p className="text-blue-500 uppercase tracking-[0.3em] text-sm font-semibold">
        Why Choose Us
      </p>

      <h2 className="mt-6 text-5xl md:text-6xl font-black leading-tight">
        Why Businesses Choose{" "}
        <span className="text-blue-500">TELSOFT.</span>
      </h2>

      <p className="mt-6 text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
        We build scalable digital products focused on performance,
        security, premium UI/UX, and long-term business growth.
      </p>

    </div>

    <div className="grid md:grid-cols-3 gap-8">

      {/* CARD 1 */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/40 hover:bg-blue-500/[0.04] transition-all duration-500">

        <Zap className="w-10 h-10 text-blue-500 mb-6" />

        <h3 className="text-2xl font-bold mb-4">
          Fast Delivery
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Rapid development process with high-quality production standards.
        </p>

      </div>

      {/* CARD 2 */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/40 hover:bg-blue-500/[0.04] transition-all duration-500">

        <ShieldCheck className="w-10 h-10 text-blue-500 mb-6" />

        <h3 className="text-2xl font-bold mb-4">
          Secure Systems
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Enterprise-grade security and optimized infrastructure for reliability.
        </p>

      </div>

      {/* CARD 3 */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/40 hover:bg-blue-500/[0.04] transition-all duration-500">

        <Palette className="w-10 h-10 text-blue-500 mb-6" />

        <h3 className="text-2xl font-bold mb-4">
          Premium UI/UX
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Beautiful interfaces designed for conversion and seamless experience.
        </p>

      </div>

      {/* CARD 4 */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/40 hover:bg-blue-500/[0.04] transition-all duration-500">

        <Rocket className="w-10 h-10 text-blue-500 mb-6" />

        <h3 className="text-2xl font-bold mb-4">
          Scalable Architecture
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Future-ready systems built for scaling startups and enterprises.
        </p>

      </div>

      {/* CARD 5 */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/40 hover:bg-blue-500/[0.04] transition-all duration-500">

        <Headphones className="w-10 h-10 text-blue-500 mb-6" />

        <h3 className="text-2xl font-bold mb-4">
          24/7 Support
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Dedicated support team available to assist your business anytime.
        </p>

      </div>

      {/* CARD 6 */}
      <div className="rounded-3xl border border-blue-500/40 bg-white/[0.03] backdrop-blur-xl p-8 hover:bg-blue-500/[0.04] transition-all duration-500">

        <Cpu className="w-10 h-10 text-blue-500 mb-6" />

        <h3 className="text-2xl font-bold mb-4">
          Modern Tech Stack
        </h3>

        <p className="text-gray-400 leading-relaxed">
          Built using cutting-edge technologies for speed and performance.
        </p>

      </div>

    </div>

  </div>

</section>
      {/* PRODUCT */}
    
{/* FAQ */}

<section className="relative py-32 px-6 border-t border-white/5">

  <div className="max-w-5xl mx-auto">

    <div className="text-center">

      <p className="text-blue-400 tracking-[0.3em] uppercase text-sm">
        FAQ
      </p>

      <h2 className="mt-6 text-5xl md:text-7xl font-black tracking-tight">
        Frequently Asked
        <span className="block text-blue-500">
          Questions.
        </span>
      </h2>

    </div>

    <div className="mt-20 space-y-6">

      {[
        {
          q: "What services does TELSOFT provide?",
          a: "We provide SaaS development, web development, UI/UX design, graphic design, and business automation systems."
        },

        {
          q: "Can TELSOFT build custom software?",
          a: "Yes. We specialize in custom software solutions tailored to your business needs and workflows."
        },

        {
          q: "Do you provide support after deployment?",
          a: "Absolutely. TELSOFT provides ongoing maintenance, updates, and technical support."
        },

        {
          q: "How long does a project usually take?",
          a: "Project timelines depend on complexity, but most websites and SaaS platforms are delivered within a few weeks."
        },

      ].map((item, i) => (

        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          viewport={{ once: true }}
          className="rounded-[28px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/30 transition-all duration-500"
        >

          <h3 className="text-2xl font-bold">
            {item.q}
          </h3>

          <p className="mt-4 text-slate-400 leading-relaxed">
            {item.a}
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>
      {/* CONTACT */}
     <section id="contact" className="relative py-32 px-6">

  <div className="max-w-6xl mx-auto">

    <div className="text-center mb-16">
      <p className="text-blue-400 tracking-[0.3em] uppercase text-sm">
        Contact
      </p>

      <h2 className="mt-4 text-5xl md:text-6xl font-black tracking-tight">
        Let’s Build Something Powerful.
      </h2>

      <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
        Have a project idea, SaaS product, POS system, or business platform?
        Let’s discuss how TELSOFT can help you scale faster.
      </p>
    </div>

    <div className="grid lg:grid-cols-2 gap-10">

      {/* LEFT INFO */}

      <div className="space-y-6">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <h3 className="text-2xl font-bold">
            Why Work With TELSOFT?
          </h3>

          <div className="mt-6 space-y-5 text-slate-300">

            <div>
              Modern SaaS & POS Solutions
            </div>

            <div>
              Premium UI/UX Design
            </div>

            <div>
              Scalable Web Platforms
            </div>

            <div>
              Business Automation Systems
            </div>

          </div>
        </div>

        <div className="rounded-3xl border border-blue-500/20 bg-blue-500/10 p-8">

          <p className="text-slate-300">
            Email
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            telsoftprivatelimited@gmail.com
          </h3>

        </div>

      </div>

      {/* FORM */}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Company Name"
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none focus:border-blue-500"
          />

          <textarea
            placeholder="Tell us about your project..."
            rows={6}
            className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full rounded-2xl bg-blue-600 hover:bg-blue-500 transition-all py-4 text-lg font-semibold shadow-[0_0_60px_rgba(37,99,235,0.45)]"
          >
            Send Message
          </button>

        </form>

      </div>

    </div>

  </div>

</section>

      {/* FOOTER */}
     <footer className="relative border-t border-white/10 py-20 px-6 overflow-hidden">

  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.12),transparent_60%)]" />

  <div className="relative max-w-7xl mx-auto grid md:grid-cols-4 gap-12 items-start">

    {/* BRAND */}

    <div className="max-w-[260px] flex flex-col justify-start">

      <div className="flex items-center gap-4">

  <Image
  src="/images/logo.png"
  alt="TELSOFT Logo"
  width={180}
  height={180}
 className="w-44 h-auto object-contain -ml-2 -mt-0"
/>

</div>
      <p className="text-slate-400 leading-relaxed mt-0">
        Modern software studio building scalable SaaS products,
        premium digital experiences, and business automation systems.
      </p>

    </div>

    {/* LINKS */}
    
    <div className="pt-4">

      <h3 className="text-lg font-semibold">
        Navigation
      </h3>

      <div className="mt-6 space-y-4 text-slate-400">

        <a href="#features" className="block hover:text-white transition">
          Features
        </a>

        <a href="#product" className="block hover:text-white transition">
          Product
        </a>

        <a href="#contact" className="block hover:text-white transition">
          Contact
        </a>

      </div>

    </div>

    {/* SERVICES */}

    <div className="pt-4">

      <h3 className="text-lg font-semibold">
        Services
      </h3>

      <div className="mt-6 space-y-4 text-slate-400">

        <p>Web Development</p>

        <p>UI/UX Design</p>

        <p>Graphic Design</p>

        <p>SaaS Platforms</p>

      </div>

    </div>

    {/* CONTACT */}

    <div className="pt-4">

      <h3 className="text-lg font-semibold">
        Contact
      </h3>

      <div className="mt-6 space-y-4 text-slate-400">

        <p>telsoftprivatelimited@gmail.com</p>

        <p>Pakistan</p>

        <p>Available Worldwide</p>

      </div>

    </div>

  </div>

  <div className="relative max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5">

    <p className="text-slate-500 text-sm">
      © 2026 TELSOFT. All rights reserved.
    </p>

    <p className="text-slate-500 text-sm">
      Designed & Developed by TELSOFT
    </p>

  </div>

</footer>
<a
  href="https://wa.me/923274994718"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl shadow-green-500/30 hover:scale-110 transition-all duration-300"
>
  <MessageCircle className="w-8 h-8" />
</a>
    </main>
  )
}