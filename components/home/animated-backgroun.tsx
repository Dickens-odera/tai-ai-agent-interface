import { motion } from "framer-motion";

export default function BackgroundAnimation(){
  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      <div className="relative h-full w-full bg-slate-950">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
        
        {/* Floating Orbs */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: -100 }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="absolute left-1/4 top-1/3 h-32 w-32 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur-3xl opacity-30"
        />
        
        <motion.div
          initial={{ scale: 0.5, x: -100 }}
          animate={{ scale: 1, x: 100 }}
          transition={{
            duration: 7,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "anticipate",
          }}
          className="absolute right-1/4 bottom-1/4 h-48 w-48 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 blur-3xl opacity-30"
        />
        
        {/* Pulsing Core */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 blur-[100px]"
        />
      </div>
    </div>
  );
};