import { motion } from "framer-motion";
import { 
  ArrowUpIcon, 
  ArrowDownIcon, 
  ArrowRightIcon,
  ClockIcon
} from "@heroicons/react/24/solid";

export default function VitalSignCard({ 
  title, 
  value, 
  unit, 
  trend, 
  status, 
  history, 
  icon: Icon, 
  color, 
  lastReading 
}) {
  const getStatusColor = (status) => {
    switch (status) {
      case "normal": return "text-green-600";
      case "warning": return "text-yellow-600";
      case "critical": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case "normal": return "bg-green-50 border-green-200";
      case "warning": return "bg-yellow-50 border-yellow-200";
      case "critical": return "bg-red-50 border-red-200";
      default: return "bg-gray-50 border-gray-200";
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "up": return <ArrowUpIcon className="h-4 w-4 text-red-500" />;
      case "down": return <ArrowDownIcon className="h-4 w-4 text-green-500" />;
      case "stable": return <ArrowRightIcon className="h-4 w-4 text-blue-500" />;
      default: return <ArrowRightIcon className="h-4 w-4 text-gray-500" />;
    }
  };

  const getColorClasses = (color) => {
    switch (color) {
      case "red": return {
        icon: "text-red-600",
        bg: "bg-red-100",
        border: "border-red-200"
      };
      case "green": return {
        icon: "text-green-600",
        bg: "bg-green-100",
        border: "border-green-200"
      };
      case "blue": return {
        icon: "text-blue-600",
        bg: "bg-blue-100",
        border: "border-blue-200"
      };
      default: return {
        icon: "text-gray-600",
        bg: "bg-gray-100",
        border: "border-gray-200"
      };
    }
  };

  const colorClasses = getColorClasses(color);

  // Create sparkline data
  const maxValue = Math.max(...history);
  const minValue = Math.min(...history);
  const range = maxValue - minValue || 1;

  const sparklinePoints = history.map((val, index) => {
    const x = (index / (history.length - 1)) * 100;
    const y = 100 - ((val - minValue) / range) * 80; // 80% height for padding
    return `${x},${y}`;
  }).join(' ');

  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg border-2 ${getStatusBg(status)} overflow-hidden`}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.02, shadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full ${colorClasses.bg}`}>
              <Icon className={`h-6 w-6 ${colorClasses.icon}`} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
              <p className="text-sm text-slate-500">Real-time monitoring</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {getTrendIcon(trend)}
            <span className={`text-sm font-medium ${getStatusColor(status)}`}>
              {status.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Value Display */}
        <div className="flex items-baseline gap-2 mb-4">
          <motion.span
            className="text-4xl font-bold text-slate-900"
            key={value}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {value}
          </motion.span>
          <span className="text-lg text-slate-600">{unit}</span>
        </div>

        {/* Sparkline Graph */}
        <div className="mb-4">
          <div className="h-16 w-full bg-slate-50 rounded-lg p-2">
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="overflow-visible"
            >
              <motion.polyline
                points={sparklinePoints}
                fill="none"
                stroke={color === "red" ? "#ef4444" : color === "green" ? "#10b981" : "#3b82f6"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
              {/* Current value indicator */}
              <motion.circle
                cx={sparklinePoints.split(' ').pop().split(',')[0]}
                cy={sparklinePoints.split(' ').pop().split(',')[1]}
                r="3"
                fill={color === "red" ? "#ef4444" : color === "green" ? "#10b981" : "#3b82f6"}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 1.2 }}
              />
            </svg>
          </div>
        </div>

        {/* Last Reading Time */}
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <ClockIcon className="h-4 w-4" />
          <span>Last reading: {lastReading.toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Status Indicator Bar */}
      <motion.div
        className={`h-1 ${
          status === "normal" ? "bg-green-500" :
          status === "warning" ? "bg-yellow-500" :
          status === "critical" ? "bg-red-500" : "bg-gray-500"
        }`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{ originX: 0 }}
      />
    </motion.div>
  );
}