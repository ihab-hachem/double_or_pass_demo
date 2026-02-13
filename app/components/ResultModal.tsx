'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ResultModalProps {
  show: boolean;
  isWin: boolean;
  amount: number;
  onPlayAgain: () => void;
}

export default function ResultModal({
  show,
  isWin,
  amount,
  onPlayAgain,
}: ResultModalProps) {
  const [confettiPieces, setConfettiPieces] = useState<number[]>([]);

  useEffect(() => {
    if (show && isWin) {
      // Generate confetti
      setConfettiPieces(Array.from({ length: 50 }, (_, i) => i));
      
      // Clear confetti after animation
      const timer = setTimeout(() => setConfettiPieces([]), 3000);
      return () => clearTimeout(timer);
    }
  }, [show, isWin]);

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onPlayAgain}
          >
            {/* Modal */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 md:p-12 max-w-md w-full border-2 border-slate-700 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Win/Loss Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="flex justify-center mb-6"
              >
                {isWin ? (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center gold-glow">
                    <svg
                      className="w-14 h-14 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/50">
                    <motion.svg
                      animate={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="w-14 h-14 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="14" r="6" />
                      <path d="M12 2v4M12 4L10 6M12 4L14 6" strokeWidth="2" stroke="currentColor" fill="none" />
                    </motion.svg>
                  </div>
                )}
              </motion.div>

              {/* Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className={`text-3xl md:text-4xl font-black font-display text-center mb-4 ${
                  isWin ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {isWin ? 'You Cashed Out!' : 'You Pushed Too Far!'}
              </motion.h2>

              {/* Amount */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center mb-8"
              >
                <div className="text-sm text-slate-400 mb-2">
                  {isWin ? 'You won' : 'You lost'}
                </div>
                <div className={`text-5xl font-black font-display ${
                  isWin ? 'text-casino-gold neon-text' : 'text-red-500'
                }`}>
                  ${amount.toFixed(2)}
                </div>
              </motion.div>

              {/* Play Again Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onPlayAgain}
                className="w-full relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-casino-gold-dark via-casino-gold to-casino-gold-light opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <div className="relative px-8 py-4 flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5 text-slate-900"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  <span className="text-lg font-bold text-slate-900">Play Again</span>
                </div>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Confetti */}
          {isWin && confettiPieces.map((piece) => (
            <div
              key={piece}
              className="confetti fixed z-[60] pointer-events-none"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
                backgroundColor: ['#fbbf24', '#f59e0b', '#10b981', '#3b82f6'][
                  Math.floor(Math.random() * 4)
                ],
                width: `${5 + Math.random() * 10}px`,
                height: `${5 + Math.random() * 10}px`,
              }}
            />
          ))}
        </>
      )}
    </AnimatePresence>
  );
}
