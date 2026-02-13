'use client';

import { ReactNode } from 'react';
import BalanceDisplay from './BalanceDisplay';
import SoundToggle from './SoundToggle';

interface GameLayoutProps {
  children: ReactNode;
  balance: number;
}

export default function GameLayout({ children, balance }: GameLayoutProps) {
  return (
    <div className="animated-bg min-h-screen relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-casino-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-casino-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      {/* UI Elements */}
      <SoundToggle />
      <BalanceDisplay balance={balance} />
      
      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
