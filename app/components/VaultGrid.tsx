'use client';

import VaultBox from './VaultBox';

interface VaultGridProps {
  remainingVaults: number[];
  selectedVault: number | null;
  bombIndex: number | null;
  onVaultClick: (index: number) => void;
  disabled: boolean;
}

export default function VaultGrid({
  remainingVaults,
  selectedVault,
  bombIndex,
  onVaultClick,
  disabled,
}: VaultGridProps) {
  const allVaults = [0, 1, 2, 3, 4];
  
  return (
    <div className="grid grid-cols-3 md:grid-cols-5 gap-4 md:gap-6 w-full max-w-4xl mx-auto">
      {allVaults.map((index) => {
        const isRemaining = remainingVaults.includes(index);
        const isRevealed = selectedVault === index || !isRemaining;
        const isBomb = bombIndex === index && isRevealed;
        const isSelected = selectedVault === index;

        return (
          <VaultBox
            key={index}
            index={index}
            isRevealed={isRevealed}
            isBomb={isBomb}
            isSelected={isSelected}
            onClick={() => onVaultClick(index)}
            disabled={disabled || !isRemaining}
          />
        );
      })}
    </div>
  );
}
