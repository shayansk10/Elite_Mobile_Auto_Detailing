import React from 'react';

interface SnowFlakeSpec {
  id: number;
  left: string;
  size: number;
  opacity: number;
  duration: string;
  delay: string;
  layer: 'far' | 'mid' | 'near';
  desktopOnly?: boolean;
  crystal?: boolean;
}

// Carefully curated deterministic flake distribution for natural winter evening atmosphere.
// Mobile renders 14 lightweight flakes; desktop renders all 38 across 3 depth planes.
const SNOWFLAKES: SnowFlakeSpec[] = [
  // Mobile + Desktop core set (lightweight, balanced opacity)
  { id: 1, left: '4%', size: 3, opacity: 0.48, duration: '15s', delay: '-2s', layer: 'mid' },
  { id: 2, left: '11%', size: 2, opacity: 0.36, duration: '19s', delay: '-7s', layer: 'far' },
  { id: 3, left: '18%', size: 5, opacity: 0.56, duration: '12s', delay: '-4s', layer: 'near', crystal: true },
  { id: 4, left: '26%', size: 2.5, opacity: 0.4, duration: '17s', delay: '-11s', layer: 'far' },
  { id: 5, left: '34%', size: 3.5, opacity: 0.52, duration: '14s', delay: '-1s', layer: 'mid' },
  { id: 6, left: '42%', size: 2, opacity: 0.34, duration: '21s', delay: '-9s', layer: 'far' },
  { id: 7, left: '51%', size: 4, opacity: 0.54, duration: '13s', delay: '-6s', layer: 'mid' },
  { id: 8, left: '59%', size: 2.5, opacity: 0.38, duration: '18s', delay: '-14s', layer: 'far' },
  { id: 9, left: '67%', size: 5.5, opacity: 0.55, duration: '11.5s', delay: '-3s', layer: 'near', crystal: true },
  { id: 10, left: '74%', size: 2, opacity: 0.36, duration: '20s', delay: '-8s', layer: 'far' },
  { id: 11, left: '82%', size: 3.5, opacity: 0.5, duration: '14.5s', delay: '-12s', layer: 'mid' },
  { id: 12, left: '89%', size: 2.5, opacity: 0.38, duration: '18.5s', delay: '-5s', layer: 'far' },
  { id: 13, left: '95%', size: 4.5, opacity: 0.52, duration: '12.5s', delay: '-10s', layer: 'near' },
  { id: 14, left: '47%', size: 3, opacity: 0.44, duration: '16s', delay: '-15s', layer: 'mid' },

  // Desktop-only richer layered snowfall (hidden on < 768px to keep mobile ultra-fast)
  { id: 15, left: '2%', size: 2, opacity: 0.34, duration: '22s', delay: '-13s', layer: 'far', desktopOnly: true },
  { id: 16, left: '7%', size: 6, opacity: 0.52, duration: '11s', delay: '-5.5s', layer: 'near', desktopOnly: true, crystal: true },
  { id: 17, left: '14%', size: 3.5, opacity: 0.45, duration: '15.5s', delay: '-9.5s', layer: 'mid', desktopOnly: true },
  { id: 18, left: '21%', size: 2, opacity: 0.32, duration: '21s', delay: '-3.5s', layer: 'far', desktopOnly: true },
  { id: 19, left: '24%', size: 4, opacity: 0.5, duration: '13.5s', delay: '-16s', layer: 'mid', desktopOnly: true },
  { id: 20, left: '29%', size: 6.5, opacity: 0.54, duration: '10.5s', delay: '-7.2s', layer: 'near', desktopOnly: true, crystal: true },
  { id: 21, left: '32%', size: 2, opacity: 0.35, duration: '19.5s', delay: '-1.5s', layer: 'far', desktopOnly: true },
  { id: 22, left: '38%', size: 3.5, opacity: 0.46, duration: '14.8s', delay: '-11.8s', layer: 'mid', desktopOnly: true },
  { id: 23, left: '44%', size: 5, opacity: 0.5, duration: '12.2s', delay: '-6.4s', layer: 'near', desktopOnly: true },
  { id: 24, left: '49%', size: 2, opacity: 0.32, duration: '22.5s', delay: '-17s', layer: 'far', desktopOnly: true },
  { id: 25, left: '54%', size: 6, opacity: 0.5, duration: '11.2s', delay: '-2.8s', layer: 'near', desktopOnly: true, crystal: true },
  { id: 26, left: '57%', size: 3, opacity: 0.44, duration: '16.5s', delay: '-8.4s', layer: 'mid', desktopOnly: true },
  { id: 27, left: '63%', size: 2.5, opacity: 0.36, duration: '20.5s', delay: '-14.2s', layer: 'far', desktopOnly: true },
  { id: 28, left: '69%', size: 3.5, opacity: 0.48, duration: '13.8s', delay: '-4.7s', layer: 'mid', desktopOnly: true },
  { id: 29, left: '72%', size: 2, opacity: 0.32, duration: '23s', delay: '-18s', layer: 'far', desktopOnly: true },
  { id: 30, left: '77%', size: 6.5, opacity: 0.54, duration: '10.8s', delay: '-9.1s', layer: 'near', desktopOnly: true, crystal: true },
  { id: 31, left: '80%', size: 2.5, opacity: 0.36, duration: '19s', delay: '-6.1s', layer: 'far', desktopOnly: true },
  { id: 32, left: '85%', size: 4, opacity: 0.48, duration: '14.2s', delay: '-1.9s', layer: 'mid', desktopOnly: true },
  { id: 33, left: '87%', size: 2, opacity: 0.3, duration: '21.5s', delay: '-15.5s', layer: 'far', desktopOnly: true },
  { id: 34, left: '92%', size: 5.5, opacity: 0.52, duration: '11.8s', delay: '-4.2s', layer: 'near', desktopOnly: true, crystal: true },
  { id: 35, left: '97%', size: 2.5, opacity: 0.38, duration: '17.5s', delay: '-13.1s', layer: 'far', desktopOnly: true },
  { id: 36, left: '16%', size: 3, opacity: 0.42, duration: '16.2s', delay: '-19s', layer: 'mid', desktopOnly: true },
  { id: 37, left: '61%', size: 4, opacity: 0.46, duration: '13.2s', delay: '-10.6s', layer: 'mid', desktopOnly: true },
  { id: 38, left: '8%', size: 2.5, opacity: 0.36, duration: '20.2s', delay: '-16.8s', layer: 'far', desktopOnly: true },
];

export const WinterSnowfall: React.FC = () => {
  return (
    <div
      id="winter-snowfall-layer"
      aria-hidden="true"
      className="winter-snow-overlay fixed inset-0 z-30 pointer-events-none overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake) => {
        const animClass =
          flake.layer === 'far'
            ? 'winter-flake-far'
            : flake.layer === 'mid'
              ? 'winter-flake-mid'
              : 'winter-flake-near';

        const visibilityClass = flake.desktopOnly ? 'hidden md:block' : 'block';

        if (flake.crystal) {
          return (
            <span
              key={flake.id}
              className={`${visibilityClass} ${animClass} absolute -top-6`}
              style={
                {
                  left: flake.left,
                  opacity: flake.opacity,
                  '--snow-duration': flake.duration,
                  '--snow-delay': flake.delay,
                } as React.CSSProperties
              }
            >
              <svg
                width={flake.size * 2.3}
                height={flake.size * 2.3}
                viewBox="0 0 24 24"
                fill="none"
                className="text-sky-100 drop-shadow-[0_0_5px_rgba(125,211,252,0.75)]"
              >
                <path
                  d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07M9 4.5l3 2.5 3-2.5M9 19.5l3-2.5 3 2.5M4.5 9l2.5 3-2.5 3M19.5 9l-2.5 3 2.5 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          );
        }

        return (
          <span
            key={flake.id}
            className={`${visibilityClass} ${animClass} absolute -top-4 rounded-full`}
            style={
              {
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                background:
                  flake.layer === 'near'
                    ? 'radial-gradient(circle, #ffffff 30%, #bae6fd 100%)'
                    : '#f0f9ff',
                boxShadow:
                  flake.layer === 'near'
                    ? '0 0 8px rgba(186, 230, 253, 0.75)'
                    : flake.layer === 'mid'
                      ? '0 0 4px rgba(224, 242, 254, 0.5)'
                      : 'none',
                '--snow-duration': flake.duration,
                '--snow-delay': flake.delay,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
};
