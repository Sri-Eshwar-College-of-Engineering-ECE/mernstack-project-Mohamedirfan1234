import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheckIcon,
  LockClosedIcon,
  CpuChipIcon,
  CloudIcon,
  BoltIcon,
  ChartBarIcon,
  ArrowRightIcon,
  GlobeAltIcon,
  ServerIcon,
  Bars3Icon,
  XMarkIcon
} from "@heroicons/react/24/outline";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const dataFlowSteps = [
    { icon: CpuChipIcon, title: "Sensor Data", step: "Step 1", color: "teal" },
    { icon: ServerIcon, title: "ESP32 Device", step: "Step 2", color: "emerald" },
    { icon: LockClosedIcon, title: "AES Encryption", step: "Step 3", color: "teal" },
    { icon: CloudIcon, title: "Cloud Storage", step: "Step 4", color: "emerald" },
    { icon: ShieldCheckIcon, title: "Decryption", step: "Step 5", color: "teal" },
    { icon: ChartBarIcon, title: "Dashboard", step: "Step 6", color: "emerald" }
  ];

  const securityFeatures = [
    {
      icon: ShieldCheckIcon,
      title: "End-to-End Encryption",
      description: "256-bit AES encryption ensures data confidentiality from device to dashboard."
    },
    {
      icon: LockClosedIcon,
      title: "Secure Authentication",
      description: "Firebase and token-based security with multi-factor authentication."
    },
    {
      icon: GlobeAltIcon,
      title: "Cloud Reliability",
      description: "Deployed on scalable infrastructure for 24/7 reliable access."
    },
    {
      icon: BoltIcon,
      title: "Real-time Monitoring",
      description: "Instant alerts, live dashboards, and automated response systems."
    }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-teal-100 selection:text-teal-900">
      {/* Navigation */}
      <nav className="bg-white/80 border-b border-gray-100 sticky top-0 z-50 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-200 group-hover:scale-110 transition-transform">
                <ShieldCheckIcon className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-slate-900 leading-none">Smart Gateway</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">IoT Security</span>
              </div>
            </Link>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-3">
              <Link to="/login">
                <button className="px-5 py-2 text-slate-600 font-bold hover:text-teal-600 transition-colors">
                  Sign in
                </button>
              </Link>
              <Link to="/signup">
                <button className="px-6 py-2.5 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition-all shadow-lg shadow-teal-100 active:scale-95">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-100 bg-white"
            >
              <div className="p-4 space-y-3">
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-5 py-4 text-slate-900 font-bold text-lg border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors">
                    Sign in to Account
                  </button>
                </Link>
                <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-5 py-4 bg-teal-600 text-white font-bold text-lg rounded-2xl shadow-xl shadow-teal-100 active:scale-95">
                    Create Free Account
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative py-12 sm:py-20 lg:py-32 overflow-hidden px-4">
        {/* Background Decorations */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-teal-50 rounded-full blur-[100px] opacity-60"></div>
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-[100px] opacity-60"></div>
          <div 
            className="absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: "radial-gradient(#0d9488 0.5px, transparent 0.5px)",
              backgroundSize: "24px 24px"
            }}
          ></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center px-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-teal-50 text-teal-700 text-sm font-black uppercase tracking-widest mb-6 border border-teal-100">
                Next-Gen IoT Security
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
                Secure Analytics for <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
                  Smarter Health
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                Military-grade 256-bit AES encryption for your healthcare IoT ecosystem. Real-time monitoring, zero latency, total privacy.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                <Link to="/signup" className="w-full sm:w-auto">
                  <button className="w-full px-10 py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-2xl flex items-center justify-center gap-3 group active:scale-95">
                    Launch Console
                    <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <Link to="/login" className="w-full sm:w-auto">
                  <button className="w-full px-10 py-5 bg-white text-slate-900 font-bold rounded-2xl border-2 border-slate-200 hover:border-teal-600 hover:text-teal-600 transition-all active:scale-95">
                    Live Demo
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Security Demonstration */}
      <section className="py-20 sm:py-32 bg-white px-4">
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-16 text-center sm:text-left">
              <div className="w-16 h-16 bg-emerald-100 rounded-3xl flex items-center justify-center shadow-lg shadow-emerald-50">
                <ShieldCheckIcon className="h-8 w-8 text-emerald-600" />
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-2">Live Security Protocol</h2>
                <p className="text-lg text-slate-500 font-medium">Visualization of end-to-end data encryption flow</p>
              </div>
            </div>

            <div className="mt-12 bg-slate-50 rounded-[40px] p-8 sm:p-12 border border-slate-100">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative items-center">
                  {dataFlowSteps.map((step, index) => (
                    <motion.div 
                      key={index} 
                      className="relative z-10"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex flex-col items-center group">
                        <div className={`w-24 h-24 sm:w-20 sm:h-20 bg-white rounded-2xl flex flex-col items-center justify-center shadow-xl shadow-slate-200 border-2 border-transparent group-hover:border-${step.color}-500 transition-all cursor-default`}>
                          <step.icon className={`h-8 w-8 text-${step.color}-600 mb-1 group-hover:scale-110 transition-transform`} />
                          <span className={`text-[10px] font-black text-${step.color}-600 uppercase tracking-tighter`}>{step.step}</span>
                        </div>
                        <p className="text-sm font-bold text-slate-800 mt-4 text-center">{step.title}</p>
                      </div>
                      
                      {/* Connector Arrows for Desktop */}
                      {index < dataFlowSteps.length - 1 && (
                        <div className="hidden lg:block absolute top-10 -right-6 text-slate-300">
                          <ArrowRightIcon className="h-4 w-4" />
                        </div>
                      )}
                    </motion.div>
                  ))}
               </div>

               <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="group"
                  >
                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Phase 1: Raw Sensor Data</h4>
                    <div className="bg-slate-900 rounded-3xl p-8 font-mono text-xs sm:text-sm shadow-2xl relative overflow-hidden group-hover:shadow-emerald-500/20 transition-all">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -translate-y-12 translate-x-12 blur-2xl"></div>
                      <pre className="text-emerald-400 leading-relaxed">
{`{
  "heartRate": 72,
  "spo2": 98,
  "temperature": 36.5,
  "status": "SECURE",
  "ts": "${new Date().toISOString()}"
}`}
                      </pre>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="group"
                  >
                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Phase 2: AES-256 Encrypted</h4>
                    <div className="bg-slate-900 rounded-3xl p-8 font-mono text-xs sm:text-sm shadow-2xl relative overflow-hidden group-hover:shadow-teal-500/20 transition-all">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full -translate-y-12 translate-x-12 blur-2xl"></div>
                       <div className="flex gap-2 mb-4">
                         <div className="w-2 h-2 rounded-full bg-red-500"></div>
                         <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                         <div className="w-2 h-2 rounded-full bg-green-500"></div>
                       </div>
                       <pre className="text-teal-400 break-all leading-relaxed opacity-80">
a8f5f1671447496de6c998dee827116cb4a7c3e9f2d84715b9c2a6d4e3f1a0b5c7d8e9f0a1b2c3d4e5f6a7b8c9d0
                      </pre>
                      <div className="mt-4 flex items-center gap-2 text-[10px] text-teal-600/50 font-bold">
                        <LockClosedIcon className="h-3 w-3" />
                        ENCRYPTION ACTIVE
                      </div>
                    </div>
                  </motion.div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section className="py-24 sm:py-32 bg-slate-50 px-4">
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <span className="text-teal-600 font-black uppercase tracking-[0.2em] text-sm">Our Capabilities</span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 mt-4 mb-6">Built for Reliability</h2>
              <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto">Enterprise-grade infrastructure designed for critical healthcare environments.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {securityFeatures.map((feature, index) => (
                <motion.div 
                  key={index} 
                  whileHover={{ y: -10 }}
                  className="bg-white border border-slate-100 rounded-[32px] p-8 sm:p-10 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-teal-100 transition-all"
                >
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center mb-8">
                    <feature.icon className="h-7 w-7 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-4">{feature.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-40 bg-slate-900 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-6xl font-black text-white mb-8 tracking-tight">
            Secure your IoT <br className="hidden sm:block" />
            <span className="text-teal-400 underline decoration-teal-800 underline-offset-8">infrastructure</span> today.
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-medium">
            Join 500+ institutions safeguarding their critical medical data with Smart Gateway's advanced encryption.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link to="/signup" className="w-full sm:w-auto">
              <button className="w-full px-12 py-5 bg-teal-500 text-slate-900 font-black rounded-2xl hover:bg-teal-400 transition-all shadow-2xl shadow-teal-500/20 active:scale-95 leading-none">
                Start Free Trial
              </button>
            </Link>
            <Link to="/login" className="w-full sm:w-auto">
              <button className="w-full px-12 py-5 bg-slate-800 text-white font-black rounded-2xl border border-slate-700 hover:bg-slate-750 transition-all active:scale-95 leading-none">
                Live Console
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
              <div className="col-span-1 sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-900">
                    <ShieldCheckIcon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xl font-black text-white">Smart Gateway</span>
                </div>
                <p className="text-slate-400 font-medium leading-relaxed max-w-xs">
                  Zero-trust security platform for critical IoT ecosystems in medical and industrial sectors.
                </p>
              </div>
              
              {[
                { title: "Product", items: ["Features", "Security", "Pricing", "Enterprise"] },
                { title: "Resources", items: ["Documentation", "API Reference", "Guides", "Support"] },
                { title: "Company", items: ["About Us", "Privacy Policy", "Terms of Service", "Contact"] }
              ].map((group, i) => (
                <div key={i}>
                  <h3 className="font-black text-white uppercase tracking-widest text-xs mb-8">{group.title}</h3>
                  <ul className="space-y-4">
                    {group.items.map((item, j) => (
                      <li key={j}>
                        <a href="#" className="text-slate-400 font-bold hover:text-teal-400 transition-colors">{item}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="border-t border-slate-800 pt-10 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
              <p className="text-slate-500 font-bold text-sm tracking-wide">&copy; 2025 Smart Gateway IoT. Built for Security.</p>
              <div className="flex gap-8">
                 <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm font-bold">Twitter</a>
                 <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm font-bold">LinkedIn</a>
                 <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm font-bold">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
