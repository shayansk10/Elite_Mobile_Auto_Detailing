import React, { useId } from 'react';
import { Snowflake } from 'lucide-react';

interface SnowDriftCapProps {
  variant?: 'card' | 'wide';
  withIcicles?: boolean;
  className?: string;
}

/**
 * Dimensional snow accumulation bank for horizontal section and card top edges.
 * Uses pure SVG gradients and ice-blue underside shadows so it looks soft and volumetric.
 */
export const SnowDriftCap: React.FC<SnowDriftCapProps> = ({
  variant = 'card',
  withIcicles = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const snowGradId = `snow-top-${variant}-${uid}`;
  const icicleGradId = `icicle-grad-${variant}-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden leading-none ${className}`}
    >
      <svg
        viewBox={variant === 'wide' ? '0 0 1200 32' : '0 0 600 28'}
        preserveAspectRatio="none"
        className={variant === 'wide' ? 'w-full h-4 sm:h-6' : 'w-full h-3.5 sm:h-5'}
      >
        <defs>
          <linearGradient id={snowGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#e0f2fe" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id={icicleGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#7dd3fc" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {variant === 'wide' ? (
          <>
            {/* Hanging subtle icicles on edges */}
            {withIcicles && (
              <g fill={`url(#${icicleGradId})`}>
                <path d="M58,8 L63,8 L60.5,27 Z" />
                <path d="M74,9 L77,9 L75.5,19 Z" />
                <path d="M295,6 L299,6 L297,21 Z" />
                <path d="M915,7 L919,7 L917,22 Z" />
                <path d="M1125,8 L1130,8 L1127.5,28 Z" />
                <path d="M1142,9 L1145,9 L1143.5,20 Z" />
              </g>
            )}
            {/* Back translucent frost shelf */}
            <path
              d="M0,0 L1200,0 L1200,7 C1140,14 1070,6 985,11 C900,16 830,8 750,12 C670,15 595,7 510,11 C430,15 350,8 265,12 C180,16 95,7 0,11 Z"
              fill="#bae6fd"
              fillOpacity="0.32"
            />
            {/* Fluffy sculpted snow drift */}
            <path
              d="M0,0 L1200,0 L1200,4 C1155,11 1095,3 1020,8 C945,13 875,5 795,9 C715,13 645,4 560,9 C480,14 405,5 320,9 C235,13 155,4 75,9 C40,11 15,7 0,6 Z"
              fill={`url(#${snowGradId})`}
            />
          </>
        ) : (
          <>
            {withIcicles && (
              <g fill={`url(#${icicleGradId})`}>
                <path d="M36,7 L40,7 L38,23 Z" />
                <path d="M49,8 L52,8 L50.5,16 Z" />
                <path d="M542,7 L546,7 L544,24 Z" />
                <path d="M556,8 L559,8 L557.5,17 Z" />
              </g>
            )}
            <path
              d="M0,0 L600,0 L600,7 C540,13 475,6 410,10 C340,14 275,6 205,11 C135,15 65,7 0,10 Z"
              fill="#bae6fd"
              fillOpacity="0.32"
            />
            <path
              d="M0,0 L600,0 L600,4 C555,10 495,4 430,8 C365,12 295,5 225,9 C155,13 85,5 25,8 C10,9 4,7 0,6 Z"
              fill={`url(#${snowGradId})`}
            />
          </>
        )}
      </svg>
    </div>
  );
};

interface ChristmasStringLightsProps {
  className?: string;
  compact?: boolean;
}

const LIGHT_BULBS = [
  { color: '#38bdf8', glow: 'rgba(56,189,248,0.85)', delay: '0s' },
  { color: '#ffffff', glow: 'rgba(255,255,255,0.9)', delay: '0.7s' },
  { color: '#ef4444', glow: 'rgba(239,68,68,0.85)', delay: '1.4s' },
  { color: '#7dd3fc', glow: 'rgba(125,211,252,0.85)', delay: '0.35s' },
  { color: '#f8fafc', glow: 'rgba(248,250,252,0.85)', delay: '1.1s' },
  { color: '#ef4444', glow: 'rgba(239,68,68,0.8)', delay: '1.8s' },
  { color: '#38bdf8', glow: 'rgba(56,189,248,0.85)', delay: '0.5s' },
  { color: '#ffffff', glow: 'rgba(255,255,255,0.9)', delay: '1.3s' },
  { color: '#ef4444', glow: 'rgba(239,68,68,0.85)', delay: '0.2s' },
  { color: '#38bdf8', glow: 'rgba(56,189,248,0.85)', delay: '0.95s' },
  { color: '#f8fafc', glow: 'rgba(248,250,252,0.85)', delay: '1.6s' },
  { color: '#ef4444', glow: 'rgba(239,68,68,0.85)', delay: '0.8s' },
];

/**
 * Tasteful low-profile Christmas string lights matching Elite navy/cyan/snow/crimson palette.
 */
export const ChristmasStringLights: React.FC<ChristmasStringLightsProps> = ({
  className = '',
  compact = false,
}) => {
  const bulbs = compact ? LIGHT_BULBS.slice(0, 8) : LIGHT_BULBS;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full overflow-hidden flex items-start justify-between px-4 sm:px-8 ${className}`}
    >
      {bulbs.map((bulb, index) => (
        <div
          key={index}
          className={`flex flex-col items-center ${index % 2 === 1 ? 'mt-0.5' : 'mt-0'} ${
            index >= 8 ? 'hidden sm:flex' : 'flex'
          }`}
        >
          <span className="w-1.5 h-1 rounded-t-sm bg-slate-700/90" />
          <span
            className="holiday-bulb w-2 h-2.5 rounded-b-full rounded-t-sm"
            style={
              {
                backgroundColor: bulb.color,
                boxShadow: `0 0 8px 1px ${bulb.glow}`,
                '--bulb-delay': bulb.delay,
              } as React.CSSProperties
            }
          />
        </div>
      ))}
    </div>
  );
};

interface PineBranchAccentProps {
  position?: 'top-left' | 'top-right';
  className?: string;
}

/**
 * Delicate frosted evergreen pine needles with subtle crimson winter berries.
 */
export const PineBranchAccent: React.FC<PineBranchAccentProps> = ({
  position = 'top-left',
  className = '',
}) => {
  const isRight = position === 'top-right';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${isRight ? 'scale-x-[-1]' : ''} ${className}`}
    >
      <svg width="78" height="58" viewBox="0 0 78 58" fill="none" className="opacity-80">
        {/* Pine stem */}
        <path d="M2,4 C20,10 42,18 66,34" stroke="#065f46" strokeWidth="2.2" strokeLinecap="round" />
        {/* Pine needles */}
        <g stroke="#10b981" strokeWidth="1.3" strokeLinecap="round" opacity="0.8">
          <path d="M10,7 L4,20" />
          <path d="M16,9 L10,24" />
          <path d="M22,11 L17,27" />
          <path d="M28,13 L25,30" />
          <path d="M35,16 L32,33" />
          <path d="M42,20 L40,36" />
          <path d="M50,24 L49,39" />
          <path d="M14,8 L24,2" />
          <path d="M24,11 L35,4" />
          <path d="M34,15 L47,9" />
          <path d="M44,21 L58,16" />
        </g>
        {/* Frost shimmer on needle tips */}
        <g stroke="#e0f2fe" strokeWidth="1" strokeLinecap="round" opacity="0.65">
          <path d="M11,22 L10,24" />
          <path d="M18,25 L17,27" />
          <path d="M33,31 L32,33" />
          <path d="M46,10 L47,9" />
          <path d="M56,17 L58,16" />
        </g>
        {/* Festive crimson berries */}
        <circle cx="19" cy="14" r="3" fill="#dc2626" />
        <circle cx="18" cy="13" r="0.9" fill="#fca5a5" />
        <circle cx="25" cy="17" r="2.7" fill="#b91c1c" />
        <circle cx="24" cy="16" r="0.8" fill="#fca5a5" />
        <circle cx="16" cy="20" r="2.5" fill="#ef4444" />
      </svg>
    </div>
  );
};

interface WinterHeadingFlakeProps {
  className?: string;
}

export const WinterHeadingFlake: React.FC<WinterHeadingFlakeProps> = ({ className = '' }) => (
  <Snowflake
    aria-hidden="true"
    className={`w-3.5 h-3.5 text-sky-200/85 shrink-0 ${className}`}
  />
);

/**
 * Heavy, dimensional snow accumulation crafted specifically for the top navbar edge.
 * Renders a crisp plump mobile SVG (< 640px) and an expansive wide desktop/tablet SVG (>= 640px),
 * with uneven stacked snow billows, frosty blue undersides, hanging icicles, and sparkling ice glints.
 */
export const NavbarHeavySnow: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const desktopTopGrad = `nav-snow-top-d-${uid}`;
  const desktopPillowGrad = `nav-snow-pillow-d-${uid}`;
  const desktopIcicleGrad = `nav-icicle-d-${uid}`;
  const mobileTopGrad = `nav-snow-top-m-${uid}`;
  const mobilePillowGrad = `nav-snow-pillow-m-${uid}`;
  const mobileIcicleGrad = `nav-icicle-m-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-0 left-0 right-0 z-10 overflow-hidden leading-none"
      style={{ filter: 'drop-shadow(0 4px 12px rgba(56, 189, 248, 0.38))' }}
    >
      {/* Mobile-proportioned heavy navbar snow (< 640px) */}
      <svg
        viewBox="0 0 430 44"
        preserveAspectRatio="none"
        className="block sm:hidden w-full h-7"
      >
        <defs>
          <linearGradient id={mobileTopGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="68%" stopColor="#f0f9ff" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id={mobilePillowGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.58" />
          </linearGradient>
          <linearGradient id={mobileIcicleGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#7dd3fc" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Hanging crystal icicles underneath snowdrifts */}
        <g fill={`url(#${mobileIcicleGrad})`}>
          <path d="M26,18 L32,18 L29,40 Z" />
          <path d="M36,19 L40,19 L38,31 Z" />
          <path d="M114,15 L119,15 L116.5,35 Z" />
          <path d="M198,17 L204,17 L201,39 Z" />
          <path d="M208,16 L212,16 L210,28 Z" />
          <path d="M294,14 L299,14 L296.5,33 Z" />
          <path d="M376,17 L382,17 L379,41 Z" />
          <path d="M387,18 L391,18 L389,30 Z" />
        </g>

        {/* Frosted icy underside drift shelf */}
        <path
          d="M0,0 L430,0 L430,19 C408,26 384,26 360,20 C336,14 316,24 288,21 C258,18 238,27 204,22 C176,18 152,25 122,20 C94,16 68,26 36,22 C18,20 8,24 0,20 Z"
          fill={`url(#${mobilePillowGrad})`}
        />

        {/* Thick piled upper snow mounds */}
        <path
          d="M0,0 L430,0 L430,15 C414,22 390,23 370,16 C352,10 330,19 306,17 C282,15 262,10 238,16 C214,22 192,19 168,14 C146,9 124,18 100,16 C76,14 54,23 28,18 C14,15 6,17 0,15 Z"
          fill={`url(#${mobileTopGrad})`}
        />

        {/* Overlapping secondary fluffy snow pillows */}
        <path
          d="M12,0 C24,11 54,13 78,4 C98,12 128,12 150,3 C174,11 206,13 230,4 C256,12 288,12 312,3 C338,11 368,14 396,5 C410,10 422,9 430,4 L430,0 Z"
          fill="#ffffff"
          fillOpacity="0.92"
        />

        {/* Sparkling ice glints */}
        <g fill="#ffffff">
          <path d="M44,8 L45.2,11 L48,12 L45.2,13 L44,16 L42.8,13 L40,12 L42.8,11 Z" opacity="0.9" />
          <path d="M188,7 L189,9.5 L191.5,10.5 L189,11.5 L188,14 L187,11.5 L184.5,10.5 L187,9.5 Z" opacity="0.85" />
          <path d="M352,8 L353.2,11 L356,12 L353.2,13 L352,16 L350.8,13 L348,12 L350.8,11 Z" opacity="0.9" />
        </g>
      </svg>

      {/* Desktop & tablet heavy navbar snow (>= 640px) */}
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="hidden sm:block w-full h-7 md:h-9"
      >
        <defs>
          <linearGradient id={desktopTopGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="65%" stopColor="#f0f9ff" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id={desktopPillowGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id={desktopIcicleGrad} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#7dd3fc" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Hanging crystal icicles spaced naturally underneath deeper snowdrifts */}
        <g fill={`url(#${desktopIcicleGrad})`}>
          <path d="M44,18 L51,18 L47.5,43 Z" />
          <path d="M58,19 L63,19 L60.5,33 Z" />
          <path d="M214,17 L220,17 L217,39 Z" />
          <path d="M366,15 L371,15 L368.5,34 Z" />
          <path d="M518,17 L525,17 L521.5,42 Z" />
          <path d="M532,18 L536,18 L534,30 Z" />
          <path d="M698,15 L704,15 L701,37 Z" />
          <path d="M852,17 L858,17 L855,40 Z" />
          <path d="M866,17 L870,17 L868,31 Z" />
          <path d="M1044,15 L1050,15 L1047,36 Z" />
          <path d="M1228,18 L1235,18 L1231.5,44 Z" />
          <path d="M1243,18 L1248,18 L1245.5,32 Z" />
          <path d="M1382,17 L1388,17 L1385,39 Z" />
        </g>

        {/* Frosted icy underside shelf with soft irregular depth */}
        <path
          d="M0,0 L1440,0 L1440,18 C1408,27 1368,25 1334,19 C1296,12 1262,26 1222,23 C1180,20 1146,13 1106,20 C1068,26 1030,14 992,19 C952,24 912,13 872,21 C834,27 794,14 752,19 C712,24 672,14 632,20 C590,26 554,14 514,22 C474,27 434,14 394,19 C354,24 316,13 276,20 C236,26 196,15 156,21 C118,26 78,16 42,23 C20,27 8,21 0,19 Z"
          fill={`url(#${desktopPillowGrad})`}
        />

        {/* Main thick fluffy piled snow bank */}
        <path
          d="M0,0 L1440,0 L1440,14 C1412,23 1378,22 1344,15 C1308,8 1272,22 1230,19 C1190,16 1154,8 1114,15 C1074,22 1036,10 998,15 C958,20 918,9 876,17 C838,23 798,10 756,15 C716,20 676,10 636,16 C594,22 556,10 516,18 C478,23 438,10 398,15 C358,20 320,9 280,16 C240,22 200,11 160,17 C122,22 82,12 46,19 C24,23 10,17 0,15 Z"
          fill={`url(#${desktopTopGrad})`}
        />

        {/* Overlapping puffed bright white snow crests */}
        <path
          d="M0,0 L1440,0 L1440,6 C1404,13 1364,12 1326,4 C1288,12 1244,14 1204,5 C1164,12 1122,10 1084,3 C1044,11 1002,12 962,4 C922,12 882,14 842,5 C802,11 762,10 722,3 C682,11 642,12 602,4 C562,12 522,14 482,5 C442,11 402,10 362,3 C322,11 282,12 242,4 C202,12 162,13 122,5 C82,13 42,14 0,6 Z"
          fill="#ffffff"
          fillOpacity="0.94"
        />

        {/* Delicate 4-point sparkling frost glints */}
        <g fill="#ffffff">
          <path d="M54,8 L55.5,11.5 L59,12.5 L55.5,13.5 L54,17 L52.5,13.5 L49,12.5 L52.5,11.5 Z" opacity="0.92" />
          <path d="M236,7 L237.2,9.8 L240,10.8 L237.2,11.8 L236,14.5 L234.8,11.8 L232,10.8 L234.8,9.8 Z" opacity="0.82" />
          <path d="M524,8 L525.5,11.5 L529,12.5 L525.5,13.5 L524,17 L522.5,13.5 L519,12.5 L522.5,11.5 Z" opacity="0.9" />
          <path d="M858,7 L859.2,10 L862,11 L859.2,12 L858,15 L856.8,12 L854,11 L856.8,10 Z" opacity="0.88" />
          <path d="M1236,8 L1237.5,11.5 L1241,12.5 L1237.5,13.5 L1236,17 L1234.5,13.5 L1231,12.5 L1234.5,11.5 Z" opacity="0.92" />
        </g>
      </svg>
    </div>
  );
};
