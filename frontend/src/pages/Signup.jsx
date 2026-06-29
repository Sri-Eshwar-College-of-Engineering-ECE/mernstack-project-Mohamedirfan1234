import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShieldCheckIcon, HomeIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { motion } from "framer-motion";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: name
      });

      setTimeout(() => navigate("/login"), 800);
    } catch (err) {
      console.error("Signup error:", err);
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 selection:bg-teal-100 selection:text-teal-900">
      {/* Back to Home Button */}
      <Link to="/" className="fixed top-4 left-4 sm:top-8 sm:left-8 z-50">
        <motion.button 
          whileHover={{ x: -4 }}
          className="flex items-center gap-2 px-4 py-2.5 bg-white shadow-xl shadow-slate-200/50 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest border border-slate-100"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Back to Site</span>
          <HomeIcon className="h-4 w-4 sm:hidden" />
        </motion.button>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-teal-600 rounded-[2rem] mb-6 shadow-2xl shadow-teal-200 border-4 border-white">
            <ShieldCheckIcon className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Create Account</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">Initialize Secure IoT Gateway</p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-8 sm:p-12 border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full -translate-y-12 translate-x-12 blur-2xl group-hover:bg-teal-500/10 transition-colors"></div>
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 pl-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Mohamed Irfan"
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.25rem] focus:outline-none focus:border-teal-600 focus:bg-white transition-all font-bold text-slate-900 placeholder:text-slate-300 shadow-inner"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 pl-1">
                Official Email
              </label>
              <input
                type="email"
                placeholder="irfan@example.com"
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.25rem] focus:outline-none focus:border-teal-600 focus:bg-white transition-all font-bold text-slate-900 placeholder:text-slate-300 shadow-inner"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-black text-slate-400 pl-1">
                Access Password
              </label>
              <input
                type="password"
                placeholder="••••••••••••"
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.25rem] focus:outline-none focus:border-teal-600 focus:bg-white transition-all font-bold text-slate-900 placeholder:text-slate-300 shadow-inner"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
              <p className="text-[10px] font-bold text-slate-400 pl-2">Minimum 6 characters for high security</p>
            </div>

            {errorMsg && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-red-50 border-2 border-red-100 rounded-2xl"
              >
                <p className="text-xs font-bold text-red-600 text-center uppercase tracking-widest">{errorMsg}</p>
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-slate-900 text-white py-5 rounded-[1.5rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 disabled:opacity-50"
            >
              {loading ? "Initializing..." : "Create Free Account"}
            </motion.button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-50 text-center relative z-10">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Already have an account? 
              <Link to="/login" className="ml-2 text-teal-600 hover:text-teal-700 transition-colors">
                Log in
              </Link>
            </p>
          </div>
        </div>
        
        <p className="mt-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
          Secure Infrastructure Ready
        </p>
      </motion.div>
    </div>
  );
}
