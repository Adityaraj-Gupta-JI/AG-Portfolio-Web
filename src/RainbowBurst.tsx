import { useEffect } from 'react';

const inks = ['#ff3d8a', '#ff7a1a', '#f0e7d3', '#c8ff2e', '#35e0ff', '#9971ff'];
export function RainbowBurst({ still, clear }: { still: boolean; clear: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(clear, still ? 2000 : 1000);
    return () => window.clearTimeout(timer);
  }, [clear, still]);
  return (
    <svg
      className={still ? 'burst' : 'burst splashing'}
      viewBox="0 0 640 330"
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) clear();
      }}
    >
      {inks.map((ink, i) => (
        <path
          key={ink}
          d={'M25 ' + (234 + 8 * i) + ' Q140 ' + (-106 + 16 * i) + ' 390 ' + (70 + 5 * i)}
          fill="none"
          stroke={ink}
          strokeWidth="7"
          strokeLinecap="round"
        />
      ))}
      {Array.from({ length: 20 }, (_, i) => {
        const angle = i * 2.4;
        const x = 316 + Math.cos(angle) * (i % 2 ? 280 : 235),
          y = 162 + Math.sin(angle) * (i % 3 ? 139 : 109);
        return (
          <g
            key={i}
            transform={'translate(' + x + ' ' + y + ') rotate(' + i * 23 + ')'}
            fill={inks[i % 6]}
            stroke="#121419"
            strokeWidth="1.5"
          >
            {i % 3 === 0 ? (
              <path d="M0-17Q3-2 14 0Q2 2 0 17Q-2 3-14 0Q-2-3 0-17Z" />
            ) : (
              <path d="M0-12Q11 6 0 8Q-10 5 0-12Z" />
            )}
          </g>
        );
      })}
    </svg>
  );
}
