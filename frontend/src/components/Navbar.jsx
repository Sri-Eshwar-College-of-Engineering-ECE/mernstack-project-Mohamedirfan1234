import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { 
  UserIcon, 
  ArrowRightOnRectangleIcon,
  HomeIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  Cog6ToothIcon,
  Bars3Icon,
  XMarkIcon
} from "@heroicons/react/24/solid";

export default function Navbar({ setToken }) {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const navItems = [
    { path: "/home", label: "Home", icon: HomeIcon },
    { path: "/esp32", label: "Live Monitor", icon: CpuChipIcon },
    { path: "/security", label: "Security Info", icon: ShieldCheckIcon },
    { path: "/settings", label: "Settings", icon: Cog6ToothIcon },
  ];

  return (
    <motion.nav 
      className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/home" className="flex items-center gap-2">
            <HomeIcon className="h-6 w-6 text-blue-600" />
            <span className="text-lg sm:text-xl font-bold text-slate-900 truncate max-w-[150px] sm:max-w-none">
              Smart Gateway IoT
            </span>
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-600 border-r pr-4 border-slate-200">
              <UserIcon className="h-4 w-4" />
              <span>Welcome, User</span>
            </div>
            
            <motion.button
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-2 px-3 sm:px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowRightOnRectangleIcon className="h-4 w-4" />
              <span className="font-medium text-sm sm:text-base text-red-700">Logout</span>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button 
              className="p-2 text-slate-600 md:hidden hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Global Desktop Navigation Buttons */}
        <div className="hidden md:flex mt-4 items-center gap-2 pb-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
              >
                <motion.button
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </motion.button>
              </Link>
            );
          })}
        </div>

        {/* Floating Quick Tabs for Mobile (Scrollable) */}
        <div className="flex md:hidden mt-3 items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {navItems.map((item) => {
             const Icon = item.icon;
             const isActive = location.pathname === item.path;
             return (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  className={`flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    isActive 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                      : 'bg-white text-slate-600 border-slate-200 shadow-xs'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {item.label}
                </Link>
             );
          })}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-b border-slate-200 z-[60] py-4"
          >
            <div className="px-4 space-y-2">
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl mb-4 border border-slate-100">
                 <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                   <UserIcon className="h-5 w-5" />
                 </div>
                 <div>
                   <p className="text-xs text-slate-500 font-medium">Logged in as</p>
                   <p className="text-sm font-bold text-slate-800 uppercase tracking-wide">Mohamed Irfan</p>
                 </div>
              </div>

              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block"
                  >
                    <motion.div
                      className={`flex items-center gap-4 px-4 py-4 rounded-xl font-bold transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
                      }`}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className={`p-2 rounded-lg ${isActive ? 'bg-white/20' : 'bg-white shadow-sm'}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-base">{item.label}</span>
                    </motion.div>
                  </Link>
                );
              })}
              
              <div className="pt-4 mt-2">
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-3 px-4 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg active:scale-95"
                >
                  <ArrowRightOnRectangleIcon className="h-5 w-5" />
                  <span>Logout Account</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
