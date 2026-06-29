import { useState } from "react";
import { motion } from "motion/react";
import { 
  ChartBarIcon, 
  ArrowDownTrayIcon,
  CalendarIcon,
  AdjustmentsHorizontalIcon,
  ArrowUpRightIcon,
  HeartIcon,
  EyeIcon,
  SunIcon
} from "@heroicons/react/24/solid";
import Chart from "../components/Chart";

export default function Analytics() {
  const [dataRange, setDataRange] = useState("1h");
  const [selectedMetric, setSelectedMetric] = useState("all");

  const mockChartData = {
    heartRate: [
      { time: "10:00", value: 72 },
      { time: "10:10", value: 75 },
      { time: "10:20", value: 73 },
      { time: "10:30", value: 78 },
      { time: "10:40", value: 76 },
      { time: "10:50", value: 74 },
    ],
    spo2: [
      { time: "10:00", value: 98 },
      { time: "10:10", value: 97 },
      { time: "10:20", value: 98 },
      { time: "10:30", value: 99 },
      { time: "10:40", value: 98 },
      { time: "10:50", value: 97 },
    ],
    temperature: [
      { time: "10:00", value: 36.5 },
      { time: "10:10", value: 36.6 },
      { time: "10:20", value: 36.4 },
      { time: "10:30", value: 36.5 },
      { time: "10:40", value: 36.7 },
      { time: "10:50", value: 36.5 },
    ],
  };

  const handleExport = () => {
    console.log("Exporting data...");
    alert("Protocol initialized: CSV data sequence ready for download.");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="w-full px-4 sm:px-6 py-6 sm:py-10">
        {/* Header Section */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-3 sm:mb-2 justify-center md:justify-start">
                <div className="p-3 bg-emerald-600 rounded-2xl shadow-xl shadow-emerald-100 border-2 border-white">
                   <ChartBarIcon className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Analytics Engine</h1>
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Deep Learning & Trend Analysis</p>
            </div>
            
            <motion.button
              onClick={handleExport}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              Download Sequence
            </motion.button>
          </div>
        </motion.div>

        {/* Global Controllers & Filters */}
        <motion.div
          className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-6 sm:p-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-8">
            <div className="flex-1 space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">
                <CalendarIcon className="h-3 w-3" />
                Temporal Range
              </label>
              <div className="relative">
                <select
                  value={dataRange}
                  onChange={(e) => setDataRange(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-emerald-600 appearance-none font-bold text-slate-900 shadow-inner"
                >
                  <option value="1h">Real-time (Last Hour)</option>
                  <option value="6h">Snapshot (6 Hours)</option>
                  <option value="24h">Daily Pattern (24h)</option>
                  <option value="7d">Weekly Trend (7 Days)</option>
                  <option value="30d">Monthly Analysis (30d)</option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <ArrowDownTrayIcon className="h-4 w-4 rotate-180" />
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1">
                <AdjustmentsHorizontalIcon className="h-3 w-3" />
                Diagnostic Metric
              </label>
              <div className="relative">
                <select
                  value={selectedMetric}
                  onChange={(e) => setSelectedMetric(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-emerald-600 appearance-none font-bold text-slate-900 shadow-inner"
                >
                  <option value="all">Full Diagnostic Array</option>
                  <option value="heartRate">Heart Rate Dynamics</option>
                  <option value="spo2">Oxygen Saturation</option>
                  <option value="temperature">Thermal Gradient</option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <ArrowDownTrayIcon className="h-4 w-4 rotate-180" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Charts Grid */}
        <div className="space-y-6 sm:space-y-8">
          {(selectedMetric === "all" || selectedMetric === "heartRate") && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 p-6 sm:p-10 border border-slate-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full -translate-y-12 translate-x-12 blur-2xl"></div>
              <div className="flex items-center justify-between mb-8 relative z-10">
                 <div>
                    <h3 className="text-xl font-black text-slate-800">Heart Rate Trends</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Pulse Dynamics Pattern</p>
                 </div>
                 <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                    <HeartIcon className="h-5 w-5" />
                 </div>
              </div>
              <div className="h-[300px] sm:h-[400px]">
                <Chart
                  title="Heart Rate Patterns"
                  data={mockChartData.heartRate}
                  color="#ef4444"
                  unit="BPM"
                />
              </div>
            </motion.div>
          )}

          {(selectedMetric === "all" || selectedMetric === "spo2") && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 p-6 sm:p-10 border border-slate-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -translate-y-12 translate-x-12 blur-2xl"></div>
              <div className="flex items-center justify-between mb-8 relative z-10">
                 <div>
                    <h3 className="text-xl font-black text-slate-800">Blood Oxygen Saturation</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">O2 Saturation Gradient</p>
                 </div>
                 <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                    <EyeIcon className="h-5 w-5" />
                 </div>
              </div>
              <div className="h-[300px] sm:h-[400px]">
                <Chart
                  title="Oxygen Concentration"
                  data={mockChartData.spo2}
                  color="#10b981"
                  unit="%"
                />
              </div>
            </motion.div>
          )}

          {(selectedMetric === "all" || selectedMetric === "temperature") && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 p-6 sm:p-10 border border-slate-100 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -translate-y-12 translate-x-12 blur-2xl"></div>
              <div className="flex items-center justify-between mb-8 relative z-10">
                 <div>
                    <h3 className="text-xl font-black text-slate-800">Body Temperature Dynamics</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Thermal Stability Report</p>
                 </div>
                 <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <SunIcon className="h-5 w-5" />
                 </div>
              </div>
              <div className="h-[300px] sm:h-[400px]">
                <Chart
                  title="Thermal Fluctuations"
                  data={mockChartData.temperature}
                  color="#3b82f6"
                  unit="°C"
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Summary Aggregation Stats */}
        <motion.div
          className="mt-8 sm:mt-12 bg-slate-900 rounded-[3rem] p-8 sm:p-12 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-10">
               <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                  <ArrowUpRightIcon className="h-6 w-6 text-emerald-400" />
               </div>
               <div>
                  <h2 className="text-2xl font-black text-white">Aggregated Intelligence</h2>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Average Composite Metrics</p>
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { label: "BPM Average", val: "74", unit: "BPM", color: "text-red-400", bg: "bg-red-500/10" },
                { label: "SpO2 Mean", val: "98.2", unit: "%", color: "text-emerald-400", bg: "bg-emerald-500/10" },
                { label: "Temperature Ø", val: "36.5", unit: "°C", color: "text-blue-400", bg: "bg-blue-500/10" }
              ].map((stat, i) => (
                <div key={i} className={`p-8 ${stat.bg} rounded-[2rem] border border-white/5 group hover:bg-white/10 transition-colors`}>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">{stat.label}</p>
                  <div className="flex items-baseline lg:justify-between">
                     <span className={`text-5xl font-black ${stat.color} tracking-tighter`}>{stat.val}</span>
                     <span className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-2">{stat.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
