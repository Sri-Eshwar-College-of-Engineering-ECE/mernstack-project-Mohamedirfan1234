import { motion } from "framer-motion";
import { 
  CpuChipIcon,
  ArrowPathIcon,
  CloudArrowUpIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  WifiIcon,
  BoltIcon,
  ArrowLeftIcon
} from "@heroicons/react/24/solid";
import { useFirebaseData } from "../hooks/useFirebaseData";
import ESP32Status from "../components/ESP32Status";
import Chart from "../components/Chart";
import DataExport from "../components/DataExport";
import SimulatorControl from "../components/SimulatorControl";
import { Link } from "react-router-dom";

export default function ESP32Monitor() {
  const { data, latestReading, loading, error, encryptionStatus } = useFirebaseData(20);

  // Generate random chart data when no real data is available
  const generateRandomData = (field) => {
    const now = new Date();
    const dataPoints = [];
    
    for (let i = 9; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 30000); // 30 seconds apart
      let value;
      
      switch (field) {
        case 'heartRate':
          value = Math.round(65 + Math.random() * 25); // 65-90 BPM
          break;
        case 'spo2':
          value = Math.round((97 + Math.random() * 3) * 10) / 10; // 97-100%
          break;
        case 'temperature':
          value = Math.round((36.2 + Math.random() * 1.0) * 10) / 10; // 36.2-37.2°C
          break;
        default:
          value = Math.random() * 100;
      }
      
      dataPoints.push({
        time: timestamp.toLocaleTimeString('en-US', { 
          hour12: false, 
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit' 
        }),
        value: value
      });
    }
    
    return dataPoints;
  };

  // Prepare chart data
  const getChartData = (field) => {
    if (data && data.length > 0) {
      // Use real data if available
      return data
        .slice(0, 10)
        .reverse()
        .map((reading, index) => {
          const timestamp = reading.timestamp ? new Date(parseInt(reading.timestamp)) : new Date();
          return {
            time: timestamp.toLocaleTimeString('en-US', { 
              hour12: false, 
              hour: '2-digit', 
              minute: '2-digit', 
              second: '2-digit' 
            }),
            value: parseFloat(reading[field]) || 0
          };
        });
    } else {
      // Generate random data for demonstration
      return generateRandomData(field);
    }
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
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="text-center lg:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-3 sm:mb-2 justify-center lg:justify-start">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-100 border-2 border-white">
                   <CpuChipIcon className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">ESP32 Live Monitor</h1>
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Real-time Telemetry & Security Analysis</p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <motion.div
                className="flex items-center gap-2 px-5 py-3 bg-white text-emerald-600 rounded-2xl shadow-sm border border-slate-100 font-black text-[10px] uppercase tracking-widest"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                AES-256 Protocol Active
              </motion.div>
              
              <motion.div
                className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-200 font-black text-[10px] uppercase tracking-widest"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                <CloudArrowUpIcon className="h-4 w-4" />
                Live Cloud Sync
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ESP32 Status and Simulator Control Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <ESP32Status />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
          >
            <SimulatorControl />
          </motion.div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <motion.div
              className="h-16 w-16 border-4 border-slate-200 border-t-blue-600 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest animate-pulse">Establishing Secure Stream...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            className="bg-red-50 border-2 border-red-100 rounded-3xl p-8 mb-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-red-100">
               <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-red-900 font-black uppercase tracking-widest mb-1">Transmission Interrupt</p>
            <p className="text-red-600 text-sm font-bold opacity-70">{error}</p>
          </motion.div>
        )}

        {/* Real-time Charts Section */}
        {!loading && data.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:gap-8">
            {[
              { title: "Heart Rate Pulse", data: getChartData('heartRate'), color: "#ef4444", unit: "BPM", bg: "bg-red-50", text: "text-red-600" },
              { title: "Oxygen Saturation", data: getChartData('spo2'), color: "#10b981", unit: "%", bg: "bg-emerald-50", text: "text-emerald-600" },
              { title: "Thermal Dynamics", data: getChartData('temperature'), color: "#3b82f6", unit: "°C", bg: "bg-blue-50", text: "text-blue-600" }
            ].map((chart, idx) => (
              <motion.div
                key={chart.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 p-6 sm:p-10 border border-slate-100 relative overflow-hidden group"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${chart.bg}/20 rounded-full -translate-y-12 translate-x-12 blur-2xl`}></div>
                <div className="flex items-center justify-between mb-8 relative z-10">
                   <div>
                      <h3 className="text-xl font-black text-slate-800">{chart.title}</h3>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Real-time Stream Analysis</p>
                   </div>
                   <div className={`px-4 py-2 ${chart.bg} ${chart.text} rounded-xl text-xs font-black uppercase tracking-widest border border-current opacity-50`}>
                      Live
                   </div>
                </div>
                <div className="h-[300px] sm:h-[400px]">
                  <Chart
                    title={chart.title}
                    data={chart.data}
                    color={chart.color}
                    unit={chart.unit}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* No Data State - Redesigned for Mobile */}
        {!loading && data.length === 0 && !error && (
          <motion.div
            className="bg-white border border-slate-100 rounded-[3rem] p-8 sm:p-16 text-center shadow-2xl shadow-slate-200/50"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-slate-100">
               <ArrowPathIcon className="h-10 w-10 text-slate-300 animate-spin-slow" />
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">
              Awaiting Secure Stream
            </h3>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-12">
              Select an interface to initialize protocol
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
              <div className="group bg-slate-50 p-8 rounded-[2rem] border-2 border-transparent hover:border-purple-600 transition-all text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                   <BoltIcon className="h-20 w-20 text-purple-600 rotate-12" />
                </div>
                <h4 className="font-black text-slate-900 mb-4 flex items-center gap-3">
                  <div className="p-2 bg-purple-600 rounded-lg shadow-lg">
                    <BoltIcon className="h-5 w-5 text-white" />
                  </div>
                  USB Serial Bridge
                </h4>
                <ul className="space-y-3 text-slate-500 font-bold text-xs uppercase tracking-tight relative z-10">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    Direct hardware connection
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    Upload esp32_usb_serial.ino
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    Run serial_bridge.py
                  </li>
                </ul>
              </div>
              
              <div className="group bg-slate-50 p-8 rounded-[2rem] border-2 border-transparent hover:border-blue-600 transition-all text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                   <WifiIcon className="h-20 w-20 text-blue-600 -rotate-12" />
                </div>
                <h4 className="font-black text-slate-900 mb-4 flex items-center gap-3">
                  <div className="p-2 bg-blue-600 rounded-lg shadow-lg">
                    <WifiIcon className="h-5 w-5 text-white" />
                  </div>
                  WiFi Direct Protocol
                </h4>
                <ul className="space-y-3 text-slate-500 font-bold text-xs uppercase tracking-tight relative z-10">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Wireless Cloud Infrastructure
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Upload esp32_encrypted_iot.ino
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Zero-Touch Integration
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/USB_SERIAL_BRIDGE_SETUP.md"
                className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white rounded-[1.25rem] font-black uppercase tracking-widest text-[10px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
              >
                Launch Bridge Guide
              </a>
              <a
                href="/ENCRYPTION_INTEGRATION_GUIDE.md"
                className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 rounded-[1.25rem] font-black uppercase tracking-widest text-[10px] border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 transition-all active:scale-95"
              >
                Launch WiFi Setup
              </a>
            </div>
          </motion.div>
        )}

        {/* Data Export and Table Section */}
        <div className="space-y-6 sm:space-y-8">
           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.5 }}
           >
             <DataExport />
           </motion.div>

           {!loading && data.length > 0 && (
             <motion.div
               className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.6 }}
             >
               <div className="p-8 sm:p-10 border-b border-slate-50 bg-slate-50/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                 <div>
                    <h2 className="text-2xl font-black text-slate-900">Sequence History</h2>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Last 10 Verified Transmissions</p>
                 </div>
                 <div className="hidden sm:block">
                    <span className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                       All Streams Operational
                    </span>
                 </div>
               </div>
               
               <div className="overflow-x-auto no-scrollbar">
                 <table className="w-full">
                   <thead>
                     <tr className="bg-slate-50/50">
                       <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Time Index</th>
                       <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Vital Metrics</th>
                       <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest hidden lg:table-cell">Identity</th>
                       <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest hidden md:table-cell">Interface</th>
                       <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Security</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-50">
                     {data.slice(0, 10).map((reading, index) => (
                       <motion.tr
                         key={reading.id}
                         initial={{ opacity: 0 }}
                         animate={{ opacity: 1 }}
                         transition={{ delay: index * 0.03 }}
                         className="hover:bg-slate-50 transition-colors"
                       >
                         <td className="px-8 py-6 whitespace-nowrap">
                            <span className="text-sm font-bold text-slate-400">
                               {new Date(parseInt(reading.timestamp)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            </span>
                         </td>
                         <td className="px-8 py-6">
                            <div className="flex flex-wrap gap-2 sm:gap-4">
                               <div className="flex items-center gap-1.5">
                                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                  <span className="text-sm font-black text-slate-900 tracking-tight">{reading.heartRate}<span className="text-[10px] text-slate-400 ml-1">BPM</span></span>
                               </div>
                               <div className="flex items-center gap-1.5">
                                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                                  <span className="text-sm font-black text-slate-900 tracking-tight">{reading.spo2}<span className="text-[10px] text-slate-400 ml-1">%</span></span>
                               </div>
                            </div>
                         </td>
                         <td className="px-8 py-6 hidden lg:table-cell">
                            <span className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                               {reading.deviceId?.split('-')[0] || "GW-01"}
                            </span>
                         </td>
                         <td className="px-8 py-6 hidden md:table-cell">
                           {reading.source === 'USB_BRIDGE' ? (
                             <span className="flex items-center gap-2 text-purple-600 font-black text-[10px] uppercase tracking-widest">
                               <BoltIcon className="h-3 w-3" />
                               USB_SER
                             </span>
                           ) : (
                             <span className="flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-widest">
                               <WifiIcon className="h-3 w-3" />
                               WLAN_01
                             </span>
                           )}
                         </td>
                         <td className="px-8 py-6">
                           {reading.encrypted && reading.integrityValid ? (
                             <div className="flex items-center gap-2 text-emerald-600 px-3 py-1.5 bg-emerald-50 rounded-xl border border-emerald-100 w-fit">
                               <ShieldCheckIcon className="h-3 w-3" />
                               <span className="text-[10px] font-black uppercase tracking-widest">Verified</span>
                             </div>
                           ) : reading.encrypted ? (
                             <div className="flex items-center gap-2 text-yellow-600 px-3 py-1.5 bg-yellow-50 rounded-xl border border-yellow-100 w-fit">
                               <LockClosedIcon className="h-3 w-3" />
                               <span className="text-[10px] font-black uppercase tracking-widest">Signed</span>
                             </div>
                           ) : (
                             <div className="flex items-center gap-2 text-slate-400 px-3 py-1.5 bg-slate-100 rounded-xl border border-slate-200 w-fit">
                               <span className="text-[10px] font-black uppercase tracking-widest">Plain</span>
                             </div>
                           )}
                         </td>
                       </motion.tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             </motion.div>
           )}
        </div>
      </div>
    </div>
  );
}
