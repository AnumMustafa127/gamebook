/**
 * Small SVG board icons for the "Four games, three boards" cards.
 */
export default function BoardSvg({ gameId }) {
  if (gameId === 'chess' || gameId === 'draughts') {
    const cells = [];
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        const dark = (r + c) % 2 === 1;
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={14 + c * 12}
            y={14 + r * 12}
            width="12"
            height="12"
            fill={dark ? '#5A3A24' : '#F6EDDD'}
          />
        );
      }
    }
    return (
      <svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true">
        <rect x="8" y="8" width="84" height="84" rx="8" fill="#E8D7B8" stroke="#C29A3F" strokeWidth="2" />
        {cells}
        {gameId === 'draughts' && (
          <>
            <circle cx="32" cy="20" r="4" fill="#B2573A" />
            <circle cx="56" cy="20" r="4" fill="#B2573A" />
            <circle cx="44" cy="80" r="4" fill="#33261D" />
            <circle cx="68" cy="80" r="4" fill="#33261D" />
          </>
        )}
      </svg>
    );
  }

  if (gameId === 'morris') {
    return (
      <svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true">
        <rect x="8" y="8" width="84" height="84" rx="8" fill="#FBF6EC" stroke="#C29A3F" strokeWidth="2" />
        <rect x="18" y="18" width="64" height="64" fill="none" stroke="#5A3A24" strokeWidth="2" />
        <rect x="30" y="30" width="40" height="40" fill="none" stroke="#5A3A24" strokeWidth="2" />
        <rect x="41" y="41" width="18" height="18" fill="none" stroke="#5A3A24" strokeWidth="2" />
        <line x1="50" y1="18" x2="50" y2="41" stroke="#5A3A24" strokeWidth="2" />
        <line x1="50" y1="59" x2="50" y2="82" stroke="#5A3A24" strokeWidth="2" />
        <line x1="18" y1="50" x2="41" y2="50" stroke="#5A3A24" strokeWidth="2" />
        <line x1="59" y1="50" x2="82" y2="50" stroke="#5A3A24" strokeWidth="2" />
        <circle cx="18" cy="18" r="3.5" fill="#B2573A" />
        <circle cx="50" cy="18" r="3.5" fill="#B2573A" />
        <circle cx="82" cy="18" r="3.5" fill="#B2573A" />
      </svg>
    );
  }

  // Ludo
  return (
    <svg viewBox="0 0 100 100" width="84" height="84" aria-hidden="true">
      <rect x="8" y="8" width="84" height="84" rx="8" fill="#FBF6EC" stroke="#C29A3F" strokeWidth="2" />
      <rect x="14" y="14" width="28" height="28" rx="4" fill="#B2573A" opacity="0.88" />
      <rect x="58" y="14" width="28" height="28" rx="4" fill="#C29A3F" opacity="0.88" />
      <rect x="14" y="58" width="28" height="28" rx="4" fill="#5A3A24" opacity="0.88" />
      <rect x="58" y="58" width="28" height="28" rx="4" fill="#8C5E3C" opacity="0.88" />
      <rect x="42" y="42" width="16" height="16" fill="#E8D7B8" stroke="#5A3A24" strokeWidth="1.5" />
    </svg>
  );
}
