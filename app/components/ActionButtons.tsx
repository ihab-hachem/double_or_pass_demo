'use client';

import { motion } from 'framer-motion';

interface ActionButtonsProps {
  onDouble: () => void;
  onCollect: () => void;
  showActions: boolean;
}

export default function ActionButtons({
  onDouble,
  onCollect,
  showActions,
}: ActionButtonsProps) {
  if (!showActions) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto mt-8"
    >
      {/* Collect Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onCollect}
        className="flex-1 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-emerald-500 opacity-90 group-hover:opacity-100 transition-opacity" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
        <div className="relative px-8 py-4 flex items-center justify-center gap-2">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
            />
          </svg>
          <span className="text-lg font-bold text-white">Collect</span>
        </div>
      </motion.button>

      {/* Double Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onDouble}
        className="flex-1 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-casino-gold-dark via-casino-gold to-casino-gold-light opacity-90 group-hover:opacity-100 transition-opacity gold-glow" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
        <div className="relative px-8 py-4 flex items-center justify-center gap-2">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
          <span className="text-lg font-bold text-slate-900">Double</span>
        </div>
      </motion.button>
    </motion.div>
  );
}
