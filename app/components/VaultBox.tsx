'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface VaultBoxProps {
  index: number;
  isRevealed: boolean;
  isBomb: boolean;
  isSelected: boolean;
  onClick: () => void;
  disabled: boolean;
}

export default function VaultBox({
  index,
  isRevealed,
  isBomb,
  isSelected,
  onClick,
  disabled,
}: VaultBoxProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="relative"
    >
      <motion.button
        onClick={onClick}
        disabled={disabled || isRevealed}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={!disabled && !isRevealed ? { scale: 1.05, y: -5 } : {}}
        whileTap={!disabled && !isRevealed ? { scale: 0.95 } : {}}
        animate={
          isRevealed && isBomb
            ? {
                scale: [1, 1.1, 0.9, 1.05, 1],
                rotate: [0, -5, 5, -5, 0],
              }
            : {}
        }
        transition={{ duration: 0.5 }}
        className={`
          relative w-full aspect-square rounded-2xl overflow-hidden
          transition-all duration-300
          ${!disabled && !isRevealed ? 'cursor-pointer' : 'cursor-not-allowed'}
          ${isRevealed && isBomb ? 'animate-shake' : ''}
        `}
      >
        {/* Base vault */}
        <div
          className={`
          absolute inset-0 flex items-center justify-center
          bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900
          border-2 transition-all duration-300
          ${
            isRevealed && isBomb
              ? 'border-red-500 bg-gradient-to-br from-red-900 via-red-800 to-red-900'
              : isRevealed && !isBomb
              ? 'border-emerald-500 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900'
              : isHovered
              ? 'border-casino-gold shadow-lg shadow-casino-gold/50'
              : 'border-slate-600'
          }
        `}
        >
          {/* Vault door effect */}
          {!isRevealed && (
            <div className="relative z-10">
              {/* Lock icon */}
              <svg
                className="w-16 h-16 text-casino-gold opacity-70"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <rect x="5" y="11" width="14" height="10" rx="2" strokeWidth="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" strokeWidth="2" />
                <circle cx="12" cy="16" r="1" fill="currentColor" />
              </svg>
              
              {/* Vault number */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-casino-gold/50">
                #{index + 1}
              </div>
            </div>
          )}

          {/* Revealed content */}
          {isRevealed && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="relative z-10"
            >
              {isBomb ? (
                // Bomb icon
                <div className="relative">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    <svg
                      className="w-20 h-20 text-red-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="14" r="6" />
                      <path d="M12 2v4M12 4L10 6M12 4L14 6" strokeWidth="2" stroke="currentColor" fill="none" />
                    </svg>
                  </motion.div>
                  
                  {/* Explosion particles */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, x: 0, y: 0 }}
                      animate={{
                        scale: [0, 1, 0],
                        x: Math.cos((i * Math.PI) / 3) * 40,
                        y: Math.sin((i * Math.PI) / 3) * 40,
                      }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="absolute top-1/2 left-1/2 w-3 h-3 bg-orange-500 rounded-full"
                    />
                  ))}
                </div>
              ) : (
                // Safe icon
                <svg
                  className="w-20 h-20 text-emerald-400"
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
              )}
            </motion.div>
          )}

          {/* Shine effect on hover */}
          {isHovered && !isRevealed && (
            <motion.div
              className="absolute inset-0 vault-shine pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          )}

          {/* 3D depth effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
        </div>

        {/* Glow effect */}
        {isHovered && !isRevealed && (
          <div className="absolute -inset-1 bg-gradient-to-r from-casino-gold/20 via-casino-gold/40 to-casino-gold/20 rounded-2xl blur-xl -z-10" />
        )}
      </motion.button>
    </motion.div>
  );
}
