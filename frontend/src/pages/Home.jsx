import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HeartIcon,
  EyeIcon,
  SunIcon,
  ShieldCheckIcon,
  ClockIcon,
  SignalIcon,
  BoltIcon,
} from "@heroicons/react/24/solid";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [securityMode, setSecurityMode] = useState(3); // 1=None, 2=AES, 3=HMAC
  const [healthData, setHealthData] = useState({
    heartRate: 72,
    spo2: 98,
    temperature: 36.5,
    lastUpdate: new Date()
  });

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate real-time health data updates
  useEffect(() => {
    const dataTimer = setInterval(() => {
      setHealthData({
        heartRate: 70 + Math.floor(Math.random() * 10),
        spo2: 96 + Math.floor(Math.random() * 4),
        temperature: 36.2 + Math.random() * 0.8,
        lastUpdate: new Date()
      });
    }, 5000);
    return () => clearInterval(dataTimer);
  }, []);

  const getSecurityStatus = () => {
    switch(securityMode) {
      case 1: return { name: "No Security", color: "red", emoji: "🔓", status: "Vulnerable" };
      case 2: return { name: "AES-256", color: "yellow", emoji: "🔒", status: "Encrypted" };
      case 3: return { name: "HMAC", color: "green", emoji: "🛡️", status: "Integrity Protected" };
      default: return { name: "HMAC", color: "green", emoji: "🛡️", status: "Integrity Protected" };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Dashboard Header */}
      <div className="bg-white shadow-sm border-b border-slate-200 sticky top-0 md:relative z-40">
        <div className="w-full px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
            <div className="text-center lg:text-left">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">
                IoT Health Dashboard
              </h1>
              <p className="text-sm sm:text-base text-slate-500 font-medium">
                Real-time Monitoring & Security Protocol
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4">
              {/* Security Mode Switcher */}
              <div className="flex flex-col sm:flex-row items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                <span className="text-[10px] uppercase tracking-widest font-black text-slate-400">Security Level</span>
                <div className="flex gap-1">
                  {[
                    { id: 1, name: "Off", color: "red", emoji: "🔓" },
                    { id: 2, name: "AES", color: "yellow", emoji: "🔒" },
                    { id: 3, name: "HMAC", color: "green", emoji: "🛡️" }
                  ].map((mode) => (
                    <motion.button
                      key={mode.id}
                      onClick={() => setSecurityMode(mode.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        securityMode === mode.id
                          ? `bg-white text-slate-900 shadow-md ring-1 ring-slate-200`
                          : 'text-slate-400 hover:text-slate-600'
                      }`}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>{mode.emoji}</span>
                      <span className="hidden sm:inline">{mode.name}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                <ClockIcon className="h-3.5 w-3.5" />
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Real-time Health Data Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Heart Rate Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 relative overflow-hidden group hover:shadow-xl transition-shadow">
            <div className="absolute top-0 right-0 p-4">
               <div className="flex items-center gap-1.5 px-2 py-1 bg-red-50 text-red-600 rounded-full animate-pulse">
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                  <span className="text-[10px] font-black uppercase tracking-tighter">Live</span>
               </div>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-red-50 text-red-600 rounded-2xl group-hover:scale-110 transition-transform">
                <HeartIcon className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">Heart Rate</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Beats Per Minute</p>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-6xl font-black text-slate-900 tracking-tighter">{healthData.heartRate}</span>
              <div className="text-right pb-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Update Frequency</p>
                <p className="text-xs font-bold text-slate-600">Every 5 Seconds</p>
              </div>
            </div>
          </div>

          {/* Blood Oxygen Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 relative overflow-hidden group hover:shadow-xl transition-shadow">
            <div className="absolute top-0 right-0 p-4">
               <div className="flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-600 rounded-full">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span className="text-[10px] font-black uppercase tracking-tighter">Active</span>
               </div>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
                <EyeIcon className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">SpO2 Level</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Blood Oxygen %</p>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-6xl font-black text-slate-900 tracking-tighter">{healthData.spo2}<span className="text-2xl text-slate-300 ml-1">%</span></span>
              <div className="text-right pb-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Oxygen Saturation</p>
                <p className="text-xs font-bold text-slate-600">Optimal Range</p>
              </div>
            </div>
          </div>

          {/* Temperature Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 relative overflow-hidden group hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1">
            <div className="absolute top-0 right-0 p-4">
               <div className="flex items-center gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 rounded-full">
                  <div className="w-1.5 h-1.5 bg-orange-600 rounded-full"></div>
                  <span className="text-[10px] font-black uppercase tracking-tighter">Stable</span>
               </div>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl group-hover:scale-110 transition-transform">
                <SunIcon className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">Body Temp</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Celsius (°C)</p>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-6xl font-black text-slate-900 tracking-tighter">{healthData.temperature.toFixed(1)}<span className="text-2xl text-slate-300 ml-1">°</span></span>
              <div className="text-right pb-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Surface Temp</p>
                <p className="text-xs font-bold text-slate-600">Normal State</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Data Flow Visualization */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8">
           <div className="xl:col-span-2 space-y-6">
              <motion.div
                className="bg-white rounded-[2rem] shadow-xl border border-slate-200 p-6 sm:p-10 relative overflow-hidden"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">
                      Live Protocol Flow
                    </h2>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">
                      Visualizing End-to-End Security Architecture
                    </p>
                  </div>
                  <div className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest">
                    Encryption Active
                  </div>
                </div>

                {/* Mobile Scrolled / Desktop Stays Flow */}
                <div className="relative bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-100 overflow-x-auto no-scrollbar">
                   <div className="flex items-start lg:items-center justify-between gap-6 sm:gap-10 min-w-max lg:min-w-0">
                      {[
                        { icon: "📡", label: "ESP32", id: "Source" },
                        { icon: "🤝", label: "TLS", id: "Handshake" },
                        { icon: securityMode >= 2 ? "🔒" : "🔓", label: "AES-256", id: securityMode >= 2 ? "Active" : "Bypass" },
                        { icon: securityMode === 3 ? "🛡️" : "⚠️", label: "HMAC", id: securityMode === 3 ? "Verified" : "Bypass" },
                        { icon: "☁️", label: "CLOUD", id: "Storage" }
                      ].map((step, i, arr) => (
                        <div key={i} className="flex items-center gap-6 sm:gap-10">
                           <div className="flex flex-col items-center gap-3">
                              <motion.div 
                                className={`w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center text-3xl sm:text-4xl border-2 ${i === 2 && securityMode < 2 ? 'border-red-100' : 'border-emerald-50'}`}
                                animate={i === 2 && securityMode >= 2 ? {
                                  boxShadow: ["0 0 0 0 rgba(16, 185, 129, 0.2)", "0 0 0 15px rgba(16, 185, 129, 0)", "0 0 0 0 rgba(16, 185, 129, 0.2)"]
                                } : {}}
                                transition={{ duration: 2, repeat: Infinity }}
                              >
                                {step.icon}
                              </motion.div>
                              <div className="text-center">
                                <p className="text-sm font-black text-slate-900 uppercase">{step.label}</p>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{step.id}</p>
                              </div>
                           </div>
                           {i < arr.length - 1 && (
                             <div className="text-slate-300 font-bold text-2xl mb-10 lg:mb-0">→</div>
                           )}
                        </div>
                      ))}
                   </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                   <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] mb-2">Original State</h4>
                      <div className="font-mono text-xs text-slate-500 break-all bg-white p-3 rounded-xl border border-slate-200">
                         {`{"bp":120,"hr":${healthData.heartRate}...}`}
                      </div>
                   </div>
                   <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="text-[10px] font-black text-yellow-600 uppercase tracking-[0.2em] mb-2">After AES-256</h4>
                      <div className="font-mono text-xs text-slate-500 break-all bg-white p-3 rounded-xl border border-slate-200">
                         {securityMode >= 2 ? "a8f5f16714474..." : "ENCRYPTION_DISABLED"}
                      </div>
                   </div>
                   <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-2">Final integrity</h4>
                      <div className="font-mono text-xs text-slate-500 break-all bg-white p-3 rounded-xl border border-slate-200">
                         {securityMode === 3 ? "HMAC_VERIFIED_SHA256" : "NO_INTEGRITY_CHECK"}
                      </div>
                   </div>
                </div>
              </motion.div>
           </div>

           <div className="space-y-6">
              <motion.div
                className="bg-slate-900 rounded-[2rem] p-8 sm:p-10 text-white h-full relative overflow-hidden group"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -translate-y-12 translate-x-12"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                     <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                        <ShieldCheckIcon className="h-6 w-6 text-blue-400" />
                     </div>
                     <h3 className="text-xl font-black">Security Summary</h3>
                  </div>
                  
                  <div className="space-y-6">
                     <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                           <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Current Level</span>
                           <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                             securityMode === 1 ? 'bg-red-500/20 text-red-400' :
                             securityMode === 2 ? 'bg-yellow-500/20 text-yellow-400' :
                             'bg-emerald-500/20 text-emerald-400'
                           }`}>
                             Level {securityMode}/3
                           </span>
                        </div>
                        <p className="text-lg font-black text-white">{getSecurityStatus().name}</p>
                        <p className="text-sm text-slate-400 font-medium mt-1">{getSecurityStatus().status}</p>
                     </div>

                     <div className="space-y-3">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-2">Security Checklist</p>
                        {[
                          { label: "Hardware Auth", ok: true },
                          { label: "AES encryption", ok: securityMode >= 2 },
                          { label: "HMAC integrity", ok: securityMode === 3 },
                          { label: "TLS handshake", ok: true }
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5">
                             <span className="text-sm font-bold text-slate-300">{item.label}</span>
                             <div className={`w-2 h-2 rounded-full ${item.ok ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-red-500'}`}></div>
                          </div>
                        ))}
                     </div>
                  </div>
                </div>
              </motion.div>
           </div>
        </div>

        {/* Quick Actions Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pb-8">
          {[
            { to: "/security", icon: ShieldCheckIcon, label: "Security", desc: "Protocol Config", color: "purple" },
            { to: "/esp32", icon: BoltIcon, label: "Live Data", desc: "ESP32 Monitor", color: "blue" },
            { to: "/analytics", icon: null, emoji: "📊", label: "Analytics", desc: "Trend Analysis", color: "emerald" },
            { to: "/devices", icon: null, emoji: "📱", label: "Devices", desc: "Device Manager", color: "orange" }
          ].map((item, i) => (
            <Link key={i} to={item.to} className="group">
              <motion.div
                className={`bg-white rounded-[2rem] p-8 border border-slate-200 transition-all hover:shadow-2xl hover:shadow-${item.color}-100 hover:-translate-y-2`}
                whileTap={{ scale: 0.98 }}
              >
                <div className={`w-16 h-16 bg-${item.color}-50 rounded-3xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                  {item.icon ? <item.icon className={`h-8 w-8 text-${item.color}-600`} /> : item.emoji}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-1">{item.label}</h3>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{item.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
