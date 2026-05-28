"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-dark text-accent-platinum"
        >
          <div className="relative flex flex-col items-center w-full max-w-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-4xl md:text-5xl font-serif italic tracking-tight mb-12"
            >
              SOL <span className="font-light tracking-tighter">IT</span>
            </motion.div>

            <div className="w-full mb-6">
              <div className="h-1.5 w-full bg-dark-surface rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                  className="h-full bg-gradient-to-r from-accent-platinum to-accent-gold rounded-full"
                />
              </div>
              <div className="flex justify-between text-xs text-accent-slate mt-2 uppercase tracking-widest">
                <span>Loading</span>
                <span>{progress}%</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-xs text-accent-slate uppercase tracking-widest"
            >
              Initializing digital infrastructure...
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
