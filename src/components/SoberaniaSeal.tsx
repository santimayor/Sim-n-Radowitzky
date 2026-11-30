import { useState } from 'react';

interface SoberaniaSealProps {
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

const ISOTIPO_SRC = '/assets/aistudio/Isotipo_Soberan_a_PNG_706313eb.png';

export function SoberaniaSeal({
  label = 'Soberanía Videojuegos',
  size = 'sm',
  className = '',
}: SoberaniaSealProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  const boxSize = size === 'md' ? 'w-10 h-10' : 'w-8 h-8';

  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden select-none pointer-events-none shrink-0 ${boxSize} ${className}`}
      role="img"
      aria-label={label}
      title={label}
    >
      <img
        src={ISOTIPO_SRC}
        alt={label}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain scale-[1.35] brightness-[2.05] contrast-[1.05] saturate-[0.8] opacity-70"
      />
    </div>
  );
}
