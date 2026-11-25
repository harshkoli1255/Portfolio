import React from 'react';

// Crisp pixel-art 4-point star matching Yugaantar's hero-sparkle
export function SparkleStar({ size = 16, className = '', color = '#f7facd' }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 7 7" 
      shapeRendering="crispEdges"
      className={`inline-block ${className}`}
    >
      <path 
        fill={color} 
        d="M3 0h1v2h2v1h1v1h-1v1h-2v2h-1v-2h-2v-1h-1v-1h1v-1h2z" 
      />
    </svg>
  );
}

// Crisp pixel diamond marker
export function PixelDiamond({ size = 12, className = '', color = '#a8e27c' }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 7 7" 
      shapeRendering="crispEdges"
      className={`inline-block ${className}`}
    >
      <path 
        fill={color} 
        d="M3 0h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h1v-1h1v-1h1z" 
      />
    </svg>
  );
}

// Pixel Adventure Chest with breathing aura
export function QuestChest({ size = 48, isOpen = false, className = '' }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Luminous aura behind chest */}
      <span className="absolute -inset-3 bg-primary/20 rounded-full blur-md animate-pulse pointer-events-none"></span>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        shapeRendering="crispEdges"
        className="relative z-10 drop-shadow-md"
      >
        {/* Chest Base & Wood Planks */}
        <path fill="#54381e" d="M2 7h20v14H2z" />
        <path fill="#784e27" d="M4 9h16v10H4z" />
        {/* Gold Trim & Brackets */}
        <path fill="#f3b822" d="M2 7h2v14H2zm18 0h2v14h-2zm-9 0h2v14h-2z" />
        <path fill="#f7facd" d="M3 7h1v14H3zm17 0h1v14h-1z" />
        {/* Lid Lip & Lock Plate */}
        <path fill="#1a1108" d="M2 11h20v2H2z" />
        <path fill="#f3b822" d="M10 10h4v5h-4z" />
        <path fill="#061431" d="M11 12h2v2h-2z" />
        {/* Lid curved top highlight */}
        <path fill="#8f5d2f" d="M4 7h16v2H4z" />
      </svg>
    </div>
  );
}

// Pixel HUD Button
export function PixelButton({ 
  children, 
  variant = 'primary', // 'primary' | 'secondary' | 'paper' | 'ghost'
  size = 'md',        // 'sm' | 'md' | 'lg'
  icon: Icon,
  onClick,
  href,
  download,
  target,
  className = '',
  disabled = false
}) {
  const sizeClasses = {
    sm: 'text-xs px-3 py-1.5 min-h-[32px] gap-1.5',
    md: 'text-sm px-4 py-2.5 min-h-[42px] gap-2',
    lg: 'text-base px-6 py-3 min-h-[48px] gap-2.5 tracking-wider'
  }[size];

  const variantClasses = {
    primary: 'bg-[#a8e27c] text-[#061431] font-bold border-2 border-[#a8e27c] shadow-[0_0_0_2px_#061431,3px_3px_0_0_#061431] hover:bg-[#bcf291] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0_0_0_2px_#061431,1px_1px_0_0_#061431]',
    secondary: 'bg-[#173571] text-[#f3f1e2] font-semibold border-2 border-[#2b4c8a] shadow-[0_0_0_2px_#061431,3px_3px_0_0_#061431] hover:bg-[#1f4796] hover:border-[#6ad5e7] active:translate-x-[1px] active:translate-y-[1px]',
    paper: 'bg-[#ebe5d0] text-[#0f2753] font-bold border-2 border-[#cbbf9f] shadow-[0_0_0_2px_#2c2518,3px_3px_0_0_#2c2518] hover:bg-[#f4f0e1] active:translate-x-[1px] active:translate-y-[1px]',
    ghost: 'bg-transparent text-[#f3f1e2] hover:bg-[#112a60]/70 border-2 border-[#2b4c8a]/50 hover:border-[#a8e27c]'
  }[variant];

  const content = (
    <>
      <PixelDiamond size={8} color={variant === 'primary' ? '#061431' : '#a8e27c'} />
      {Icon && <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />}
      <span className="font-hud uppercase">{children}</span>
    </>
  );

  if (href) {
    return (
      <a 
        href={href} 
        download={download}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={`inline-flex items-center justify-center font-hud cursor-pointer select-none transition-all duration-100 ${sizeClasses} ${variantClasses} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button 
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-hud cursor-pointer select-none transition-all duration-100 disabled:opacity-50 disabled:pointer-events-none ${sizeClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}

// Quest & Category Status Badge
export function QuestBadge({ 
  children, 
  variant = 'cyan', // 'cyan' | 'lime' | 'gold' | 'night' | 'paper'
  className = '' 
}) {
  const styles = {
    cyan: 'bg-[#112a60] text-[#6ad5e7] border border-[#6ad5e7]/40 shadow-[1px_1px_0_0_#061431]',
    lime: 'bg-[#112a60] text-[#a8e27c] border border-[#a8e27c]/40 shadow-[1px_1px_0_0_#061431]',
    gold: 'bg-[#112a60] text-[#f7facd] border border-[#f7facd]/40 shadow-[1px_1px_0_0_#061431]',
    night: 'bg-[#061431] text-[#a7b6d6] border border-[#2b4c8a] shadow-[1px_1px_0_0_#061431]',
    paper: 'bg-[#ebe5d0] text-[#0f2753] border border-[#cbbf9f] shadow-[1px_1px_0_0_#3b3123]'
  }[variant];

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-hud uppercase tracking-wider rounded-none ${styles} ${className}`}>
      <span className="w-1.5 h-1.5 bg-current rotate-45 inline-block"></span>
      {children}
    </span>
  );
}

// HUD Terminal Coordinates
export function HUDCoordinates({ coords = 'X: 104 // Y: 892 // REALM: NOCTURNE' }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#061431]/80 border border-[#2b4c8a] text-[11px] font-mono text-[#a7b6d6]">
      <span className="w-2 h-2 rounded-full bg-[#a8e27c] animate-ping"></span>
      <span>{coords}</span>
    </div>
  );
}
