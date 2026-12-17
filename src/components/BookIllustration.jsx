/**
 * Refined SVG illustrations of the Wooden Game Book and its components.
 * Used in the Hero and as graceful gallery placeholders until real photos are added.
 */
export default function BookIllustration({ variant = 'hero', className = '' }) {
  if (variant === 'drawer') {
    return (
      <svg
        viewBox="0 0 400 280"
        className={className}
        role="img"
        aria-label="Illustration of the 4-compartment wooden storage drawer"
      >
        <rect width="400" height="280" rx="14" fill="#FBF6EC" />
        {/* Outer drawer frame */}
        <rect x="44" y="42" width="312" height="196" rx="10" fill="#5A3A24" />
        <rect x="56" y="54" width="288" height="172" rx="6" fill="#E8D7B8" />
        {/* 4 compartments */}
        <rect x="64" y="62" width="132" height="74" rx="4" fill="#F6EDDD" stroke="#C29A3F" strokeWidth="1.5" />
        <rect x="204" y="62" width="132" height="74" rx="4" fill="#F6EDDD" stroke="#C29A3F" strokeWidth="1.5" />
        <rect x="64" y="144" width="132" height="74" rx="4" fill="#F6EDDD" stroke="#C29A3F" strokeWidth="1.5" />
        <rect x="204" y="144" width="132" height="74" rx="4" fill="#F6EDDD" stroke="#C29A3F" strokeWidth="1.5" />
        {/* Compartment 1: Chess pieces */}
        <circle cx="96" cy="98" r="10" fill="#5A3A24" />
        <circle cx="126" cy="98" r="10" fill="#5A3A24" />
        <circle cx="156" cy="98" r="10" fill="#E8D7B8" stroke="#5A3A24" strokeWidth="2" />
        {/* Compartment 2: Morris/Draughts discs */}
        <circle cx="236" cy="92" r="11" fill="#33261D" />
        <circle cx="266" cy="92" r="11" fill="#33261D" />
        <circle cx="296" cy="92" r="11" fill="#B2573A" />
        <circle cx="251" cy="112" r="11" fill="#B2573A" />
        <circle cx="281" cy="112" r="11" fill="#33261D" />
        {/* Compartment 3: Ludo tokens & die */}
        <circle cx="94" cy="180" r="8" fill="#B2573A" />
        <circle cx="116" cy="180" r="8" fill="#C29A3F" />
        <circle cx="138" cy="180" r="8" fill="#5A3A24" />
        <rect x="158" y="168" width="22" height="22" rx="4" fill="#FBF6EC" stroke="#5A3A24" strokeWidth="2" />
        <circle cx="169" cy="179" r="2.2" fill="#33261D" />
        {/* Compartment 4: Stand sticks */}
        <rect x="224" y="166" width="92" height="10" rx="5" fill="#5A3A24" />
        <rect x="224" y="186" width="92" height="10" rx="5" fill="#8C5E3C" />
        {/* Drawer pull */}
        <rect x="172" y="226" width="56" height="8" rx="4" fill="#C29A3F" />
      </svg>
    );
  }

  if (variant === 'stand') {
    return (
      <svg
        viewBox="0 0 400 280"
        className={className}
        role="img"
        aria-label="Illustration of the Wooden Game Book standing upright with two stand sticks"
      >
        <rect width="400" height="280" rx="14" fill="#FBF6EC" />
        {/* Shelf shadow */}
        <ellipse cx="200" cy="236" rx="120" ry="12" fill="#E8D7B8" />
        {/* Two stand sticks */}
        <rect x="108" y="206" width="184" height="12" rx="6" fill="#C29A3F" />
        <rect x="120" y="188" width="14" height="34" rx="4" fill="#5A3A24" />
        <rect x="266" y="188" width="14" height="34" rx="4" fill="#5A3A24" />
        {/* Standing Wooden Book */}
        <rect x="128" y="42" width="144" height="168" rx="10" fill="#5A3A24" />
        <rect x="136" y="48" width="16" height="156" rx="3" fill="#432A19" />
        <rect x="164" y="56" width="96" height="140" rx="6" fill="none" stroke="#C29A3F" strokeWidth="2" />
        <text
          x="212"
          y="118"
          textAnchor="middle"
          fill="#F6EDDD"
          fontFamily="Georgia, serif"
          fontSize="16"
          fontWeight="bold"
        >
          WOODEN
        </text>
        <text
          x="212"
          y="140"
          textAnchor="middle"
          fill="#E8D7B8"
          fontFamily="Georgia, serif"
          fontSize="14"
        >
          GAME BOOK
        </text>
      </svg>
    );
  }

  if (variant === 'pieces') {
    return (
      <svg
        viewBox="0 0 400 280"
        className={className}
        role="img"
        aria-label="Illustration of chess pieces, 24 Morris/Draughts pieces, Ludo tokens, and die"
      >
        <rect width="400" height="280" rx="14" fill="#FBF6EC" />
        {/* Chess King & Pawn */}
        <g transform="translate(65, 62)">
          <rect x="14" y="88" width="44" height="12" rx="4" fill="#5A3A24" />
          <path d="M22 88 L28 42 L44 42 L50 88 Z" fill="#5A3A24" />
          <circle cx="36" cy="30" r="12" fill="#5A3A24" />
          <rect x="33" y="8" width="6" height="14" rx="2" fill="#C29A3F" />
          <rect x="29" y="12" width="14" height="5" rx="2" fill="#C29A3F" />
        </g>
        {/* Morris / Draughts stacked discs */}
        <g transform="translate(166, 98)">
          <ellipse cx="32" cy="64" rx="26" ry="9" fill="#33261D" />
          <ellipse cx="32" cy="54" rx="26" ry="9" fill="#4B382B" stroke="#C29A3F" strokeWidth="1" />
          <ellipse cx="32" cy="34" rx="26" ry="9" fill="#B2573A" />
          <ellipse cx="32" cy="24" rx="26" ry="9" fill="#C96B4C" stroke="#F6EDDD" strokeWidth="1" />
        </g>
        {/* Ludo tokens & die */}
        <g transform="translate(262, 92)">
          <circle cx="24" cy="58" r="13" fill="#B2573A" />
          <circle cx="56" cy="58" r="13" fill="#C29A3F" />
          <rect x="20" y="10" width="38" height="38" rx="8" fill="#F6EDDD" stroke="#5A3A24" strokeWidth="2.5" />
          <circle cx="31" cy="21" r="3" fill="#33261D" />
          <circle cx="47" cy="21" r="3" fill="#33261D" />
          <circle cx="39" cy="29" r="3" fill="#B2573A" />
          <circle cx="31" cy="37" r="3" fill="#33261D" />
          <circle cx="47" cy="37" r="3" fill="#33261D" />
        </g>
        <text
          x="200"
          y="232"
          textAnchor="middle"
          fill="#5A3A24"
          fontFamily="sans-serif"
          fontSize="13"
          fontWeight="600"
        >
          Chess Pieces · 24 Morris / Draughts Discs · Ludo Tokens & Die
        </text>
      </svg>
    );
  }

  // Default: Hero open wooden book with chessboard top
  const squares = [];
  const startX = 228;
  const startY = 66;
  const sq = 21;
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const isDark = (row + col) % 2 === 1;
      squares.push(
        <rect
          key={`${row}-${col}`}
          x={startX + col * sq}
          y={startY + row * sq}
          width={sq}
          height={sq}
          fill={isDark ? '#5A3A24' : '#F6EDDD'}
        />
      );
    }
  }

  return (
    <svg
      viewBox="0 0 460 320"
      className={className}
      role="img"
      aria-label="Illustration of the open Wooden Game Book with a chessboard page and built-in drawer"
    >
      {/* Soft warm backdrop */}
      <rect width="460" height="320" rx="18" fill="#FBF6EC" />
      <ellipse cx="230" cy="282" rx="190" ry="16" fill="#E8D7B8" opacity="0.85" />

      {/* Outer wooden book cover */}
      <rect x="28" y="42" width="404" height="226" rx="12" fill="#432A19" />
      {/* Drawer lip at bottom */}
      <rect x="40" y="256" width="380" height="16" rx="6" fill="#5A3A24" stroke="#C29A3F" strokeWidth="1.5" />
      <rect x="196" y="261" width="68" height="6" rx="3" fill="#C29A3F" />

      {/* Left page (wooden cover / Morris preview) */}
      <rect x="38" y="50" width="184" height="202" rx="6" fill="#E8D7B8" />
      <rect x="48" y="60" width="164" height="182" rx="4" fill="#F6EDDD" stroke="#C29A3F" strokeWidth="1.5" />
      {/* Subtle Nine Men's Morris motif on left page */}
      <rect x="74" y="84" width="112" height="112" fill="none" stroke="#5A3A24" strokeWidth="2" />
      <rect x="92" y="102" width="76" height="76" fill="none" stroke="#5A3A24" strokeWidth="2" />
      <rect x="110" y="120" width="40" height="40" fill="none" stroke="#5A3A24" strokeWidth="2" />
      <line x1="130" y1="84" x2="130" y2="120" stroke="#5A3A24" strokeWidth="2" />
      <line x1="130" y1="160" x2="130" y2="196" stroke="#5A3A24" strokeWidth="2" />
      <line x1="74" y1="140" x2="110" y2="140" stroke="#5A3A24" strokeWidth="2" />
      <line x1="150" y1="140" x2="186" y2="140" stroke="#5A3A24" strokeWidth="2" />
      <circle cx="92" cy="102" r="5" fill="#B2573A" />
      <circle cx="130" cy="84" r="5" fill="#33261D" />
      <circle cx="168" cy="102" r="5" fill="#B2573A" />
      <text
        x="130"
        y="222"
        textAnchor="middle"
        fill="#5A3A24"
        fontFamily="Georgia, serif"
        fontSize="12"
        fontWeight="bold"
      >
        3 Inside Board Pages
      </text>

      {/* Center book spine */}
      <rect x="220" y="46" width="8" height="210" fill="#5A3A24" />
      <line x1="224" y1="50" x2="224" y2="252" stroke="#C29A3F" strokeWidth="1.5" />

      {/* Right page: Chessboard */}
      <rect x="228" y="50" width="194" height="202" rx="6" fill="#E8D7B8" />
      <g transform="translate(13, 0)">
        <rect x="225" y="63" width="174" height="174" rx="3" fill="#5A3A24" />
        {squares}
        {/* Sample wooden chess pieces */}
        <circle cx="240" cy="76" r="6" fill="#33261D" stroke="#C29A3F" strokeWidth="1.2" />
        <circle cx="282" cy="76" r="6" fill="#33261D" stroke="#C29A3F" strokeWidth="1.2" />
        <circle cx="324" cy="97" r="6" fill="#33261D" stroke="#C29A3F" strokeWidth="1.2" />
        <circle cx="261" cy="202" r="6" fill="#FBF6EC" stroke="#5A3A24" strokeWidth="1.5" />
        <circle cx="303" cy="223" r="6" fill="#FBF6EC" stroke="#5A3A24" strokeWidth="1.5" />
        <circle cx="366" cy="223" r="6" fill="#FBF6EC" stroke="#5A3A24" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
