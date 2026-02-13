'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface NotificationProps {
  show: boolean;
  message: string;
}

export default function Notification({ show, message }: NotificationProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="glass gold-glow rounded-2xl px-6 py-4 border-2 border-casino-gold/50 backdrop-blur-lg">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                <svg
                  className="w-6 h-6 text-casino-gold"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </motion.div>
              <span className="text-white font-semibold">{message}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
