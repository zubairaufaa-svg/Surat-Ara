import React, { useRef, useState } from 'react';
import { CARD_CONTENT } from './cardContent';
import sandTexture from './assets/sand-texture.webp';
import parchmentTexture from './assets/parchment-texture.webp';
import waxSealImage from './assets/wax-seal.webp';
import catStampImage from './assets/cat-stamp.webp';
import page2ComicImage from './assets/page2-comic.webp';
import lilySprigImage from './assets/lily-sprig.webp';
import stampXiaoImage from './assets/stamp-xiao.webp';
import stampKitsuneImage from './assets/stamp-kitsune.webp';

const STARS = [
  // Delicate pinpoint & medium twinkling stars (warm ivory & cool silver-blue)
  { top: '4%',  left: '6%',  size: 1.6, dur: '4.2s', delay: '0.1s', color: '#F5FAFF' },
  { top: '7%',  left: '14%', size: 2.2, dur: '3.6s', delay: '0.8s', color: '#FFF6E6' },
  { top: '12%', left: '21%', size: 1.5, dur: '4.8s', delay: '1.5s', color: '#E8F4FF' },
  { top: '5%',  left: '29%', size: 1.8, dur: '3.9s', delay: '0.4s', color: '#F8FBFF' },
  { top: '9%',  left: '37%', size: 2.6, dur: '5.1s', delay: '1.1s', color: '#FFF8EA' },
  { top: '15%', left: '44%', size: 1.4, dur: '4.4s', delay: '2.2s', color: '#E4F2FF' },
  { top: '6%',  left: '52%', size: 2.0, dur: '3.7s', delay: '0.6s', color: '#F6FAFF' },
  { top: '13%', left: '61%', size: 1.7, dur: '4.6s', delay: '1.7s', color: '#FFF4DE' },
  { top: '4%',  left: '69%', size: 1.5, dur: '5.0s', delay: '0.9s', color: '#EAF4FF' },
  { top: '19%', left: '9%',  size: 2.1, dur: '4.3s', delay: '1.9s', color: '#F4FAFF' },
  { top: '22%', left: '25%', size: 1.5, dur: '3.8s', delay: '0.5s', color: '#FFF7E8' },
  { top: '27%', left: '16%', size: 1.8, dur: '4.9s', delay: '2.5s', color: '#E6F3FF' },
  { top: '25%', left: '34%', size: 1.4, dur: '4.1s', delay: '1.3s', color: '#F8FCFF' },
  { top: '31%', left: '7%',  size: 1.9, dur: '5.3s', delay: '0.3s', color: '#FFF5E2' },
  { top: '36%', left: '19%', size: 1.4, dur: '4.0s', delay: '2.7s', color: '#E8F4FF' },
  { top: '21%', left: '50%', size: 1.6, dur: '4.5s', delay: '1.0s', color: '#F4FAFF' },
  { top: '26%', left: '66%', size: 2.1, dur: '3.9s', delay: '2.1s', color: '#FFF6E6' },
  { top: '16%', left: '92%', size: 2.0, dur: '3.6s', delay: '0.7s', color: '#F4FAFF' },
  { top: '28%', left: '89%', size: 1.6, dur: '4.7s', delay: '1.6s', color: '#E6F3FF' },
  { top: '35%', left: '83%', size: 1.9, dur: '5.2s', delay: '2.3s', color: '#FFF7E8' },
  { top: '39%', left: '58%', size: 1.5, dur: '4.4s', delay: '1.2s', color: '#E8F4FF' },
  { top: '40%', left: '4%',  size: 1.6, dur: '4.8s', delay: '0.2s', color: '#F8FBFF' },
  { top: '10%', left: '47%', size: 1.3, dur: '3.4s', delay: '2.9s', color: '#EBF6FF' },
  { top: '17%', left: '31%', size: 1.4, dur: '4.2s', delay: '0.8s', color: '#FFF8EC' },
  { top: '29%', left: '42%', size: 1.3, dur: '5.0s', delay: '1.8s', color: '#EAF4FF' },
  { top: '3%',  left: '41%', size: 1.7, dur: '4.3s', delay: '1.4s', color: '#F4FAFF' },
  { top: '8%',  left: '58%', size: 1.4, dur: '3.7s', delay: '2.4s', color: '#FFF5E2' },
  { top: '23%', left: '59%', size: 1.3, dur: '4.6s', delay: '0.5s', color: '#E8F4FF' },
  { top: '34%', left: '94%', size: 1.6, dur: '4.1s', delay: '1.5s', color: '#F8FCFF' },
  { top: '42%', left: '90%', size: 1.3, dur: '5.1s', delay: '2.6s', color: '#FFF6E6' },
];

const SPARKLE_STARS = [
  { top: '8%',  left: '19%', size: 11, dur: '4.8s', delay: '0.3s' },
  { top: '14%', left: '53%', size: 10, dur: '5.6s', delay: '1.9s' },
  { top: '6%',  left: '64%', size: 12, dur: '4.4s', delay: '0.9s' },
  { top: '24%', left: '11%', size: 9,  dur: '5.2s', delay: '2.4s' },
  { top: '29%', left: '75%', size: 10, dur: '4.9s', delay: '1.1s' },
  { top: '18%', left: '38%', size: 8,  dur: '5.8s', delay: '3.0s' },
];

const WIND_RIBBONS = [
  { top: '18%', width: 320, duration: '13s', delay: '0s', opacity: 0.34 },
  { top: '31%', width: 410, duration: '16s', delay: '3.5s', opacity: 0.28 },
  { top: '57%', width: 350, duration: '14s', delay: '2s', opacity: 0.32 },
  { top: '71%', width: 390, duration: '15s', delay: '5.5s', opacity: 0.26 },
];

function NightBeachBackdrop() {
  return (
    <>
      {/* Dreamy starry night sky */}
      <div aria-hidden="true" className="stars-layer">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star-dot"
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.color,
              boxShadow: `0 0 ${s.size * 3.2}px ${s.color}`,
              animationDuration: s.dur,
              animationDelay: s.delay,
            }}
          />
        ))}

        {/* Delicate 4-point sparkle stars */}
        {SPARKLE_STARS.map((sp, i) => (
          <svg
            key={`sp-${i}`}
            className="star-sparkle"
            style={{
              top: sp.top,
              left: sp.left,
              width: `${sp.size}px`,
              height: `${sp.size}px`,
              animationDuration: sp.dur,
              animationDelay: sp.delay,
            }}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 0 C12.8 8.5 15.5 11.2 24 12 C15.5 12.8 12.8 15.5 12 24 C11.2 15.5 8.5 12.8 0 12 C8.5 11.2 11.2 8.5 12 0 Z"
              fill="#F8FCFF"
            />
          </svg>
        ))}

        {/* Occasional gentle shooting star */}
        <span className="shooting-star shooting-star-1" />
      </div>

      {/* Ethereal full moon with soft lunar maria & layered corona */}
      <div aria-hidden="true" className="moon-halo" />
      <div aria-hidden="true" className="moon-ring" />
      <div aria-hidden="true" className="moon-disc">
        <svg viewBox="0 0 120 120" className="w-full h-full block" fill="none">
          <defs>
            <radialGradient id="moon-sphere" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="38%" stopColor="#F6FAFE" />
              <stop offset="72%" stopColor="#DAE8F3" />
              <stop offset="92%" stopColor="#AFC4D6" />
              <stop offset="100%" stopColor="#8EA8BE" />
            </radialGradient>
            <radialGradient id="moon-rim-glow" cx="50%" cy="50%" r="50%">
              <stop offset="82%" stopColor="rgba(255,255,255,0)" />
              <stop offset="100%" stopColor="rgba(232,246,255,0.65)" />
            </radialGradient>
            <clipPath id="moon-face-clip">
              <circle cx="60" cy="60" r="58" />
            </clipPath>
            <filter id="maria-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.6" />
            </filter>
          </defs>

          <circle cx="60" cy="60" r="58" fill="url(#moon-sphere)" />

          {/* Soft realistic lunar maria & subtle crater shading */}
          <g clipPath="url(#moon-face-clip)" filter="url(#maria-blur)" opacity="0.42">
            <ellipse cx="44" cy="46" rx="16" ry="12" transform="rotate(-18 44 46)" fill="#93AAC0" />
            <ellipse cx="69" cy="41" rx="11" ry="8" transform="rotate(20 69 41)" fill="#9EB5C9" />
            <ellipse cx="76" cy="56" rx="13" ry="9" transform="rotate(8 76 56)" fill="#8CA4BA" />
            <ellipse cx="54" cy="68" rx="12" ry="9" transform="rotate(-12 54 68)" fill="#A3B8CB" opacity="0.85" />
            <ellipse cx="35" cy="66" rx="8" ry="6" transform="rotate(14 35 66)" fill="#8EA6BC" opacity="0.72" />
            <circle cx="62" cy="84" r="7" fill="#94ABC0" opacity="0.6" />
          </g>

          {/* Subtle bright highland craters */}
          <g clipPath="url(#moon-face-clip)" opacity="0.28">
            <circle cx="48" cy="82" r="2.2" fill="#FFFFFF" />
            <circle cx="80" cy="72" r="1.8" fill="#FFFFFF" />
            <circle cx="32" cy="42" r="1.5" fill="#FFFFFF" />
          </g>

          <circle cx="60" cy="60" r="58" fill="url(#moon-rim-glow)" />
        </svg>
      </div>
      <div aria-hidden="true" className="moon-path" />

      {/* Gentle night sea breeze */}
      <div aria-hidden="true" className="breeze-layer">
        {WIND_RIBBONS.map((w, i) => (
          <svg
            key={i}
            className="wind-ribbon"
            style={{
              top: w.top,
              width: `${w.width}px`,
              height: '40px',
              animationDuration: w.duration,
              animationDelay: w.delay,
            }}
            viewBox="0 0 360 40"
            fill="none"
          >
            <path
              d="M0 22 C75 6, 145 36, 220 16 C275 2, 318 22, 360 12"
              stroke={`rgba(218, 242, 255, ${w.opacity})`}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        ))}
      </div>

      {/* Night ocean waves + coastal sand */}
      <div aria-hidden="true" className="shore-wrap">
        {/* Distant swell */}
        <svg className="wave-svg wave-1" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <g>
            <path
              fill="rgba(26, 78, 118, 0.42)"
              d="M0,120 C240,75 480,165 720,115 C960,65 1200,160 1440,120 L1440,400 L0,400 Z"
            />
            <path
              fill="none"
              stroke="rgba(196, 232, 250, 0.22)"
              strokeWidth="1.8"
              d="M0,120 C240,75 480,165 720,115 C960,65 1200,160 1440,120"
            />
          </g>
          <g transform="translate(1440,0)">
            <path
              fill="rgba(26, 78, 118, 0.42)"
              d="M0,120 C240,75 480,165 720,115 C960,65 1200,160 1440,120 L1440,400 L0,400 Z"
            />
            <path
              fill="none"
              stroke="rgba(196, 232, 250, 0.22)"
              strokeWidth="1.8"
              d="M0,120 C240,75 480,165 720,115 C960,65 1200,160 1440,120"
            />
          </g>
        </svg>

        {/* Mid ocean wave */}
        <svg className="wave-svg wave-2" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <g>
            <path
              fill="rgba(16, 56, 88, 0.68)"
              d="M0,180 C220,130 440,230 720,178 C1000,126 1220,225 1440,180 L1440,400 L0,400 Z"
            />
            <path
              fill="none"
              stroke="rgba(212, 240, 255, 0.34)"
              strokeWidth="2.2"
              d="M0,180 C220,130 440,230 720,178 C1000,126 1220,225 1440,180"
            />
          </g>
          <g transform="translate(1440,0)">
            <path
              fill="rgba(16, 56, 88, 0.68)"
              d="M0,180 C220,130 440,230 720,178 C1000,126 1220,225 1440,180 L1440,400 L0,400 Z"
            />
            <path
              fill="none"
              stroke="rgba(212, 240, 255, 0.34)"
              strokeWidth="2.2"
              d="M0,180 C220,130 440,230 720,178 C1000,126 1220,225 1440,180"
            />
          </g>
        </svg>

        {/* Near rolling wave */}
        <svg className="wave-svg wave-3" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <g>
            <path
              fill="rgba(10, 38, 62, 0.88)"
              d="M0,248 C290,204 510,295 720,244 C930,193 1180,292 1440,248 L1440,400 L0,400 Z"
            />
            <path
              fill="none"
              stroke="rgba(226, 246, 255, 0.48)"
              strokeWidth="2.6"
              d="M0,248 C290,204 510,295 720,244 C930,193 1180,292 1440,248"
            />
          </g>
          <g transform="translate(1440,0)">
            <path
              fill="rgba(10, 38, 62, 0.88)"
              d="M0,248 C290,204 510,295 720,244 C930,193 1180,292 1440,248 L1440,400 L0,400 Z"
            />
            <path
              fill="none"
              stroke="rgba(226, 246, 255, 0.48)"
              strokeWidth="2.6"
              d="M0,248 C290,204 510,295 720,244 C930,193 1180,292 1440,248"
            />
          </g>
        </svg>

        {/* Seamless foamy surf washing onto the wet sand */}
        <svg className="wave-svg wave-surf" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <g>
            <path
              fill="rgba(156, 206, 232, 0.20)"
              d="M0,322 C210,302 410,334 640,316 C870,298 1120,336 1440,322 L1440,400 L0,400 Z"
            />
            <path
              fill="rgba(218, 242, 255, 0.14)"
              d="M0,326 C220,308 420,338 640,320 C880,302 1130,340 1440,326 L1440,342 C1130,355 880,320 640,336 C420,352 220,326 0,342 Z"
            />
            <path
              fill="none"
              stroke="rgba(234, 248, 255, 0.52)"
              strokeWidth="2.2"
              strokeLinecap="round"
              d="M0,322 C210,302 410,334 640,316 C870,298 1120,336 1440,322"
            />
          </g>
          <g transform="translate(1440,0)">
            <path
              fill="rgba(156, 206, 232, 0.20)"
              d="M0,322 C210,302 410,334 640,316 C870,298 1120,336 1440,322 L1440,400 L0,400 Z"
            />
            <path
              fill="rgba(218, 242, 255, 0.14)"
              d="M0,326 C220,308 420,338 640,320 C880,302 1130,340 1440,326 L1440,342 C1130,355 880,320 640,336 C420,352 220,326 0,342 Z"
            />
            <path
              fill="none"
              stroke="rgba(234, 248, 255, 0.52)"
              strokeWidth="2.2"
              strokeLinecap="round"
              d="M0,322 C210,302 410,334 640,316 C870,298 1120,336 1440,322"
            />
          </g>
        </svg>

        {/* Organic moonlit sandy shoreline */}
        <div className="beach-sand-wrap">
          <svg
            className="sand-clip-defs"
            width="0"
            height="0"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <clipPath id="sand-shore-clip" clipPathUnits="objectBoundingBox">
                <path d="M0,0.22 C0.18,0.12 0.36,0.18 0.54,0.11 C0.72,0.04 0.88,0.13 1,0.17 L1,1 L0,1 Z" />
              </clipPath>
            </defs>
          </svg>

          <div className="beach-sand-surface">
            {/* Base moonlit sand color gradients & wet shoreline sheen */}
            <svg
              className="sand-base-svg"
              viewBox="0 0 1440 200"
              preserveAspectRatio="none"
            >
              <defs>
                {/* Cool-warm coastal sand illuminated by night sky & moon */}
                <linearGradient id="sand-body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#65737B" />
                  <stop offset="10%" stopColor="#585B5D" />
                  <stop offset="28%" stopColor="#6C6458" />
                  <stop offset="56%" stopColor="#544E46" />
                  <stop offset="82%" stopColor="#383634" />
                  <stop offset="100%" stopColor="#1F2227" />
                </linearGradient>

                {/* Glossy dark wet sand zone immediately under receding waves */}
                <linearGradient id="wet-sand-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(168, 210, 232, 0.42)" />
                  <stop offset="32%" stopColor="rgba(42, 62, 76, 0.58)" />
                  <stop offset="100%" stopColor="rgba(42, 62, 76, 0)" />
                </linearGradient>

                {/* Moonlight pool aligned with the moon on the upper right */}
                <radialGradient id="sand-moon-glow" cx="76%" cy="14%" r="48%" fx="78%" fy="10%">
                  <stop offset="0%" stopColor="rgba(210, 234, 248, 0.34)" />
                  <stop offset="38%" stopColor="rgba(154, 186, 206, 0.14)" />
                  <stop offset="100%" stopColor="rgba(120, 152, 174, 0)" />
                </radialGradient>

                {/* Subtle secondary ambient sky glow near center-left */}
                <radialGradient id="sand-ambient-glow" cx="38%" cy="22%" r="42%">
                  <stop offset="0%" stopColor="rgba(182, 202, 214, 0.13)" />
                  <stop offset="100%" stopColor="rgba(182, 202, 214, 0)" />
                </radialGradient>
              </defs>

              <rect width="1440" height="200" fill="url(#sand-body-grad)" />
              <path
                fill="url(#wet-sand-grad)"
                d="M0,44 C260,24 520,36 778,22 C1036,8 1266,26 1440,34 L1440,86 C1220,74 960,90 710,76 C450,62 210,82 0,72 Z"
              />
              <rect width="1440" height="200" fill="url(#sand-moon-glow)" />
              <rect width="1440" height="200" fill="url(#sand-ambient-glow)" />

              {/* Soft natural tide contours (gentle, non-repeating) */}
              <path
                fill="none"
                stroke="rgba(220, 238, 248, 0.18)"
                strokeWidth="1.5"
                d="M0,58 C280,44 540,56 800,40 C1060,24 1260,42 1440,48"
              />
              <path
                fill="none"
                stroke="rgba(26, 30, 34, 0.24)"
                strokeWidth="2.4"
                d="M0,104 C240,94 490,114 780,100 C1050,88 1260,108 1440,102"
              />
              <path
                fill="none"
                stroke="rgba(220, 210, 192, 0.08)"
                strokeWidth="1.2"
                d="M0,102 C240,92 490,112 780,98 C1050,86 1260,106 1440,100"
              />
            </svg>

            {/* Seamless organic procedural sand grain & wind ripples */}
            <div
              className="sand-grain-layer"
              style={{ backgroundImage: `url(${sandTexture})` }}
            />

            {/* Soft vignette shading toward left/right edges & bottom foreground */}
            <div className="sand-depth-vignette" />
          </div>

          {/* Delicate lacy seafoam crest kissing the shoreline */}
          <svg
            className="sand-foam-edge"
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
          >
            <path
              fill="none"
              stroke="rgba(228, 246, 255, 0.42)"
              strokeWidth="4.5"
              strokeLinecap="round"
              d="M0,44 C259,24 518,36 778,22 C1037,8 1267,26 1440,34"
              filter="blur(2px)"
            />
            <path
              fill="none"
              stroke="rgba(242, 251, 255, 0.68)"
              strokeWidth="1.6"
              strokeLinecap="round"
              d="M0,44 C259,24 518,36 778,22 C1037,8 1267,26 1440,34"
            />
          </svg>

          {/* Subtle understated coastal pebbles near corners */}
          <svg
            className="sand-pebbles"
            viewBox="0 0 1440 200"
            preserveAspectRatio="xMidYMax slice"
          >
            <defs>
              <radialGradient id="peb-grad-l" cx="62%" cy="28%" r="70%">
                <stop offset="0%" stopColor="#565B5E" />
                <stop offset="55%" stopColor="#2B2E31" />
                <stop offset="100%" stopColor="#181B1F" />
              </radialGradient>
              <radialGradient id="peb-grad-r" cx="68%" cy="24%" r="72%">
                <stop offset="0%" stopColor="#69747B" />
                <stop offset="50%" stopColor="#2D3135" />
                <stop offset="100%" stopColor="#171B20" />
              </radialGradient>
            </defs>
            <g opacity="0.58">
              <ellipse cx="118" cy="145" rx="12" ry="3.2" fill="rgba(10, 12, 16, 0.45)" />
              <path d="M107,143 C107,139 113,137 119,138 C126,139 129,142 128,144 C126,146 111,146 107,143 Z" fill="url(#peb-grad-l)" />
              <ellipse cx="145" cy="151" rx="7" ry="2" fill="rgba(10, 12, 16, 0.38)" />
              <path d="M139,150 C139,147 143,146 147,147 C150,148 151,150 150,151 C148,152 141,152 139,150 Z" fill="url(#peb-grad-l)" />
              <ellipse cx="94" cy="154" rx="5" ry="1.6" fill="rgba(10, 12, 16, 0.35)" />
              <ellipse cx="94" cy="153" rx="4.2" ry="1.8" fill="#2A2D31" />

              <ellipse cx="1310" cy="137" rx="14" ry="3.5" fill="rgba(10, 12, 16, 0.48)" />
              <path d="M1297,135 C1298,130 1306,128 1313,129 C1320,130 1323,134 1322,136 C1320,138 1302,138 1297,135 Z" fill="url(#peb-grad-r)" />
              <ellipse cx="1278" cy="144" rx="8" ry="2.2" fill="rgba(10, 12, 16, 0.4)" />
              <path d="M1271,143 C1271,140 1276,139 1280,140 C1284,141 1285,143 1284,144 C1282,145 1273,145 1271,143 Z" fill="url(#peb-grad-r)" />
              <ellipse cx="1344" cy="148" rx="5.5" ry="1.6" fill="rgba(10, 12, 16, 0.32)" />
              <ellipse cx="1344" cy="147" rx="4.8" ry="2" fill="#32373C" />
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

function StampImage({ src }) {
  return (
    <div className="shrink-0 rotate-[2deg] drop-shadow-[0_6px_12px_rgba(15,37,54,0.24)]">
      <img
        src={src}
        alt="Prangko Vintage"
        className="w-24 sm:w-32 h-auto block rounded-[2px]"
        loading="eager"
      />
    </div>
  );
}

const LILY_PETALS = [
  { left: '4%',  top: '14%', size: 46, delay: '0.0s', dur: '5.4s', rot: '-18deg', sway: '18px' },
  { left: '12%', top: '42%', size: 36, delay: '0.35s', dur: '5.0s', rot: '14deg', sway: '-14px' },
  { left: '7%',  top: '70%', size: 42, delay: '0.7s', dur: '5.8s', rot: '-26deg', sway: '22px' },
  { left: '18%', top: '8%',  size: 32, delay: '0.2s', dur: '4.9s', rot: '22deg', sway: '-16px' },
  { left: '26%', top: '82%', size: 34, delay: '0.55s', dur: '5.3s', rot: '-12deg', sway: '14px' },
  { left: '84%', top: '12%', size: 44, delay: '0.15s', dur: '5.6s', rot: '20deg', sway: '-20px' },
  { left: '91%', top: '38%', size: 50, delay: '0.45s', dur: '5.2s', rot: '-16deg', sway: '16px' },
  { left: '82%', top: '66%', size: 38, delay: '0.8s', dur: '5.5s', rot: '24deg', sway: '-18px' },
  { left: '76%', top: '10%', size: 30, delay: '0.3s', dur: '4.8s', rot: '-22deg', sway: '12px' },
  { left: '72%', top: '80%', size: 36, delay: '0.6s', dur: '5.4s', rot: '12deg', sway: '-14px' },
  { left: '44%', top: '6%',  size: 28, delay: '0.4s', dur: '4.7s', rot: '-10deg', sway: '15px' },
  { left: '58%', top: '9%',  size: 30, delay: '0.65s', dur: '5.1s', rot: '16deg', sway: '-15px' },
];

function LilySvg({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      {/* 6 delicate curved lily petals (zero shared gradient IDs for full cross-browser safety) */}
      <g transform="translate(40 40)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M0,-2 C-8,-12 -11,-26 0,-36 C11,-26 8,-12 0,-2 Z"
              fill={angle % 120 === 0 ? '#FCF7F0' : '#F4E6E2'}
              stroke="rgba(186, 146, 140, 0.58)"
              strokeWidth="0.7"
            />
            <path
              d="M0,-4 C-4,-12 -5,-22 0,-31 C5,-22 4,-12 0,-4 Z"
              fill="rgba(255, 255, 255, 0.62)"
            />
            <path
              d="M0,-5 L0,-27"
              stroke="rgba(196, 168, 142, 0.42)"
              strokeWidth="0.6"
              strokeLinecap="round"
            />
          </g>
        ))}
        {/* Soft green throat & golden stamens */}
        <circle cx="0" cy="0" r="5" fill="#B6C49A" opacity="0.78" />
        <line x1="0" y1="0" x2="-6" y2="-9" stroke="#859666" strokeWidth="0.9" />
        <line x1="0" y1="0" x2="7" y2="-7" stroke="#859666" strokeWidth="0.9" />
        <line x1="0" y1="0" x2="0" y2="10" stroke="#859666" strokeWidth="0.9" />
        <ellipse cx="-6.5" cy="-9.5" rx="2.3" ry="1.15" transform="rotate(-35 -6.5 -9.5)" fill="#D9A84E" />
        <ellipse cx="7.5" cy="-7.5" rx="2.3" ry="1.15" transform="rotate(38 7.5 -7.5)" fill="#D9A84E" />
        <ellipse cx="0" cy="10.5" rx="2.3" ry="1.15" fill="#D9A84E" />
      </g>
    </svg>
  );
}

function LilyShower({ burstKey }) {
  return (
    <div key={burstKey} aria-hidden="true" className="lily-shower">
      {LILY_PETALS.map((l, i) => (
        <span
          key={i}
          className="lily-blossom"
          style={{
            left: l.left,
            top: l.top,
            animationDelay: l.delay,
            animationDuration: l.dur,
            '--lily-rot': l.rot,
            '--lily-sway': l.sway,
          }}
        >
          <LilySvg size={l.size} />
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState(0); // 0 = amplop, 1 = halaman 1, 2 = halaman 2
  const [lilyBurst, setLilyBurst] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const stageRef = useRef(null);
  const pointerDownPos = useRef({ x: 0, y: 0 });
  const movedRef = useRef(false);

  const handlePointerMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const maxTilt = 14;
    const ry = (px - 0.5) * (maxTilt * 2);
    const rx = (0.5 - py) * (maxTilt * 2);

    if (e.buttons === 1 || e.pointerType === 'touch') {
      const dx = Math.abs(e.clientX - pointerDownPos.current.x);
      const dy = Math.abs(e.clientY - pointerDownPos.current.y);
      if (dx > 8 || dy > 8) movedRef.current = true;
    }

    setTilt({
      rx: Math.max(-maxTilt, Math.min(maxTilt, rx)),
      ry: Math.max(-maxTilt, Math.min(maxTilt, ry)),
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerDown = (e) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
    movedRef.current = false;
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const goToPage = (nextPage) => {
    setPage(nextPage);
    if (nextPage === 1 || nextPage === 2) {
      setLilyBurst((n) => n + 1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLetter = () => {
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    goToPage(1);
  };

  const transformStyle = `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;
  const transitionStyle = tilt.active
    ? 'transform 0.14s ease-out'
    : 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)';

  // ========== VIEW 1: 3D VINTAGE SEALED ENVELOPE ==========
  if (page === 0) {
    return (
      <main className="night-ocean-stage relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-10 sm:px-8 overflow-hidden">
        <NightBeachBackdrop />

        <div className="relative z-10 w-full max-w-[560px] flex flex-col items-center">
          <div
            ref={stageRef}
            className="scene-3d group relative w-full cursor-pointer select-none focus:outline-none touch-none"
            role="button"
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onClick={handleOpenLetter}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                goToPage(1);
              }
            }}
            aria-label="Ketuk amplop untuk membuka surat"
          >
            <div
              aria-hidden="true"
              className="contact-shadow absolute left-[8%] right-[8%] -bottom-8 h-12 rounded-full transition-transform duration-300"
              style={{
                transform: `translateX(${-tilt.ry * 1.1}px) scale(${tilt.active ? 0.96 : 1})`,
                opacity: tilt.active ? 0.85 : 0.72,
              }}
            />

            <div
              className="rig-3d relative w-full aspect-[1.48/1]"
              style={{
                transform: transformStyle,
                WebkitTransform: transformStyle,
                transition: transitionStyle,
              }}
            >
              {/* Aged thick envelope slab edges */}
              <div className="slab-edge slab-right" />
              <div className="slab-edge slab-left" />
              <div className="slab-edge slab-top" />
              <div className="slab-edge slab-bottom" />

              {/* Main vintage envelope front */}
              <section
                className="card-face card-face-front envelope-vintage absolute inset-0 rounded-[4px] border border-[#9E805A]/90 shadow-[0_26px_60px_rgba(2,10,18,0.68)] overflow-hidden"
                style={{ backgroundImage: `url(${parchmentTexture})` }}
              >
                {/* Warm candlelight / moonlight sheen tracking cursor */}
                <div
                  className="foil-glare absolute inset-0 z-20 rounded-[4px]"
                  style={{
                    opacity: tilt.active ? 0.42 : 0.14,
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,244,218,0.82) 0%, rgba(255,244,218,0) 60%)`,
                  }}
                />

                {/* Aged envelope folded side & bottom triangles */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 600 405"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="env-side-l" x1="0%" y1="50%" x2="100%" y2="50%">
                      <stop offset="0%" stopColor="rgba(116, 82, 48, 0.22)" />
                      <stop offset="68%" stopColor="rgba(138, 102, 62, 0.08)" />
                      <stop offset="100%" stopColor="rgba(116, 82, 48, 0.18)" />
                    </linearGradient>
                    <linearGradient id="env-side-r" x1="100%" y1="50%" x2="0%" y2="50%">
                      <stop offset="0%" stopColor="rgba(108, 76, 44, 0.26)" />
                      <stop offset="68%" stopColor="rgba(138, 102, 62, 0.08)" />
                      <stop offset="100%" stopColor="rgba(108, 76, 44, 0.18)" />
                    </linearGradient>
                    <linearGradient id="env-bottom-flap" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255, 248, 232, 0.22)" />
                      <stop offset="22%" stopColor="rgba(164, 128, 86, 0.12)" />
                      <stop offset="100%" stopColor="rgba(96, 66, 36, 0.28)" />
                    </linearGradient>
                    <linearGradient id="env-top-flap" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255, 247, 228, 0.34)" />
                      <stop offset="65%" stopColor="rgba(196, 162, 118, 0.16)" />
                      <stop offset="100%" stopColor="rgba(128, 92, 54, 0.24)" />
                    </linearGradient>
                    <filter id="flap-shadow" x="-10%" y="-10%" width="120%" height="135%">
                      <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#3A2210" floodOpacity="0.34" />
                    </filter>
                  </defs>

                  {/* Left triangular side fold */}
                  <polygon points="0,0 300,224 0,405" fill="url(#env-side-l)" />
                  <line x1="0" y1="0" x2="300" y2="224" stroke="rgba(104,70,38,0.22)" strokeWidth="1" />
                  <line x1="0" y1="405" x2="300" y2="224" stroke="rgba(96,64,34,0.26)" strokeWidth="1.2" />

                  {/* Right triangular side fold */}
                  <polygon points="600,0 300,224 600,405" fill="url(#env-side-r)" />
                  <line x1="600" y1="0" x2="300" y2="224" stroke="rgba(104,70,38,0.22)" strokeWidth="1" />
                  <line x1="600" y1="405" x2="300" y2="224" stroke="rgba(96,64,34,0.26)" strokeWidth="1.2" />

                  {/* Bottom flap */}
                  <polygon points="0,405 262,210 338,210 600,405" fill="url(#env-bottom-flap)" />
                  <polyline
                    points="0,405 262,210 338,210 600,405"
                    fill="none"
                    stroke="rgba(108,74,40,0.34)"
                    strokeWidth="1.2"
                  />

                  {/* Top closing triangular flap with soft cast shadow */}
                  <g filter="url(#flap-shadow)">
                    <path
                      d="M0,0 L600,0 L318,224 Q300,236 282,224 Z"
                      fill="url(#env-top-flap)"
                    />
                    <path
                      d="M0,0 L600,0 L318,224 Q300,236 282,224 Z"
                      fill="none"
                      stroke="rgba(98,64,32,0.38)"
                      strokeWidth="1.3"
                    />
                    {/* Fine antique inner trim along the flap */}
                    <path
                      d="M22,12 L578,12 L314,213 Q300,222 286,213 Z"
                      fill="none"
                      stroke="rgba(122,82,44,0.26)"
                      strokeWidth="0.9"
                    />
                  </g>
                </svg>

                {/* Subtle antique edge vignette & hairline frame */}
                <div className="envelope-vignette pointer-events-none absolute inset-0" />
                <div className="pointer-events-none absolute inset-[8px] border border-[#6E4D30]/25 rounded-[2px]" />

                {/* Vintage metadata & content */}
                <div className="relative h-full w-full px-5 py-4 sm:px-8 sm:py-6 flex flex-col justify-between text-[#1A1008]">
                  <div className="flex items-center justify-between z-layer-1">
                    <span className="vintage-ink-crisp font-mono font-medium text-[9px] sm:text-[10px] tracking-[0.22em] text-[#2B1B0F] uppercase">
                      {CARD_CONTENT.edition}
                    </span>
                    <span className="vintage-ink-crisp font-mono font-medium text-[9px] sm:text-[10px] tracking-[0.2em] text-[#2B1B0F] uppercase">
                      {CARD_CONTENT.issueNo}
                    </span>
                  </div>

                  {/* Two vintage Indonesian postage stamps glued flat on the upper-left corner */}
                  <div
                    aria-hidden="true"
                    className="envelope-stamps pointer-events-none select-none absolute left-4 top-10 sm:left-6 sm:top-12"
                  >
                    <img
                      src={stampXiaoImage}
                      alt="Prangko Vintage Xiao Indonesia"
                      className="env-stamp-item env-stamp-xiao w-[66px] sm:w-[98px] h-auto block"
                      draggable={false}
                      loading="eager"
                    />
                    <img
                      src={stampKitsuneImage}
                      alt="Prangko Vintage Kitsune Indonesia"
                      className="env-stamp-item env-stamp-kitsune w-[66px] sm:w-[98px] h-auto block"
                      draggable={false}
                      loading="eager"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 z-layer-1 mt-auto">
                    <p className="vintage-ink-crisp text-center font-serif font-medium italic text-[14px] sm:text-[16px] text-[#1D120A] tracking-wide">
                      {CARD_CONTENT.frontSubtitle}
                    </p>
                    <div className="flex items-center justify-between border-t border-[#4B321C]/35 pt-2">
                      <span className="vintage-ink-crisp font-serif font-medium text-[13px] sm:text-[15px] italic text-[#180F09] truncate max-w-[62%]">
                        To: {CARD_CONTENT.to}
                      </span>
                      <span className="vintage-ink-crisp font-mono font-medium text-[9px] sm:text-[10px] tracking-[0.18em] text-[#2B1B0F] uppercase">
                        {CARD_CONTENT.date}
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Lily sprig + crimson wax seal placed outside overflow-hidden so the flower breaks naturally past the envelope edge */}
              <div className="card-face-front envelope-seal-group pointer-events-none select-none">
                <img
                  src={lilySprigImage}
                  alt="Tangkai Bunga Lili Putih"
                  aria-hidden="true"
                  className="lily-sprig-seal pointer-events-none select-none absolute w-[250px] max-w-none sm:w-[400px] h-auto z-0"
                  draggable={false}
                  loading="eager"
                />
                <img
                  src={waxSealImage}
                  alt="Stempel Segel Lilin Merah"
                  className="wax-seal-image relative z-10 w-24 h-24 sm:w-36 sm:h-36 object-contain select-none"
                  draggable={false}
                  loading="eager"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center">
            <button
              type="button"
              onClick={() => goToPage(1)}
              className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-mist/85 hover:text-mist transition border-b border-mist/35 hover:border-mist/80 pb-1 min-h-[36px]"
            >
              Ketuk amplop untuk membuka →
            </button>
          </div>
        </div>
      </main>
    );
  }

  // ========== VIEW 2: HALAMAN 1 (SURAT UTAMA) ==========
  if (page === 1) {
    return (
      <main className="night-ocean-stage relative min-h-[100dvh] w-full flex flex-col items-center px-4 py-8 sm:px-6 sm:py-12">
        <NightBeachBackdrop />
        <LilyShower burstKey={`p1-${lilyBurst}`} />

        <div className="relative z-10 w-full max-w-[680px] animate-unfold">
          <div className="mb-5 flex items-center justify-between px-1">
            <button
              type="button"
              onClick={() => goToPage(0)}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist/90 hover:text-mist transition border-b border-mist/40 hover:border-mist/85 pb-1"
            >
              ← Tutup Amplop
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist/80">
              HAL. 1 / 2 · {CARD_CONTENT.date}
            </span>
          </div>

          <article
            className="letter-sheet-vintage relative w-full rounded-[3px] border border-[#9B7D58]/90 p-3 sm:p-5 shadow-[0_30px_76px_rgba(2,10,18,0.72)] text-[#2A1C12] overflow-hidden"
            style={{ backgroundImage: `url(${parchmentTexture})` }}
          >
            {/* Soft antique tea-stained edge burn & fold creases */}
            <div aria-hidden="true" className="letter-aged-overlay pointer-events-none absolute inset-0" />

            <div className="relative w-full border border-[#6E4D30]/35 px-5 py-7 sm:px-10 sm:py-10">
              <div className="pointer-events-none absolute inset-[5px] border border-[#8E6A44]/28" />

              <header className="relative flex items-start justify-between gap-4 border-b border-[#4D341E]/35 pb-6 mb-7">
                <div className="relative pt-1">
                  {/* Red rubber stamp pressed overlapping around "Hay sayang.." */}
                  <img
                    src={catStampImage}
                    alt="Stempel Kucing Merah"
                    aria-hidden="true"
                    draggable={false}
                    className="cat-rubber-stamp pointer-events-none select-none absolute left-[78px] sm:left-[108px] -top-5 sm:-top-7 w-28 h-28 sm:w-36 sm:h-36 object-contain z-20"
                  />

                  <p className="relative z-10 vintage-ink-crisp font-mono font-medium text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-[#2F1E12] mb-1.5">
                    {CARD_CONTENT.edition} · {CARD_CONTENT.issueNo}
                  </p>
                  <p className="relative z-10 vintage-ink-crisp font-serif text-2xl sm:text-[34px] italic font-semibold text-[#140C06] leading-tight">
                    {CARD_CONTENT.greeting}
                  </p>
                  <p className="relative z-10 vintage-ink-crisp mt-1 font-mono font-medium text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#2F1E12]">
                    {CARD_CONTENT.city}
                  </p>
                </div>

                <StampImage src={CARD_CONTENT.stampImage} />
              </header>

              <section className="vintage-letter-body space-y-5 font-serif font-medium text-[17.5px] sm:text-[19.5px] leading-[1.78] text-[#180F09]">
                {CARD_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="whitespace-pre-line break-words">
                    {paragraph}
                  </p>
                ))}
              </section>

              <footer className="mt-10 pt-6 border-t border-[#4D341E]/35 flex items-end justify-between gap-4">
                <div>
                  <p className="vintage-ink-crisp font-mono font-medium text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#2F1E12] mb-1">
                    {CARD_CONTENT.closing}
                  </p>
                  <p className="vintage-ink-crisp font-serif text-2xl italic font-semibold text-[#140C06]">
                    {CARD_CONTENT.from}
                  </p>
                </div>

                <img
                  src={waxSealImage}
                  alt="Stempel Segel Lilin Merah"
                  className="wax-seal-image-sm w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0 -rotate-[4deg] select-none"
                  draggable={false}
                />
              </footer>
            </div>
          </article>

          {/* Clear bottom navigation: Next page button stands out unmistakably */}
          <div className="mt-8 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
            <button
              type="button"
              onClick={() => goToPage(0)}
              className="order-2 sm:order-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#F4FAFF]/90 hover:text-white transition bg-[#061524]/55 hover:bg-[#061524]/75 border border-mist/35 hover:border-mist/70 rounded-full px-5 py-2.5 backdrop-blur-sm min-h-[42px]"
            >
              ← Kembali ke Amplop
            </button>

            <button
              type="button"
              onClick={() => goToPage(2)}
              className="order-1 sm:order-2 w-full sm:w-auto font-mono font-medium text-[11px] sm:text-[12px] uppercase tracking-[0.2em] text-[#1A1008] bg-[#F2E5C9] hover:bg-[#FAF1DC] transition border border-[#B08D60] rounded-full px-6 py-3 shadow-[0_10px_28px_rgba(2,10,18,0.52)] hover:shadow-[0_12px_32px_rgba(2,10,18,0.62)] hover:-translate-y-[1px] min-h-[44px] flex items-center justify-center gap-2"
            >
              <span>Baca Halaman Berikutnya (2/2)</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  // ========== VIEW 3: HALAMAN 2 (KERTAS KOSONG SIAP DIISI) ==========
  return (
    <main className="night-ocean-stage relative min-h-[100dvh] w-full flex flex-col items-center px-4 py-8 sm:px-6 sm:py-12">
      <NightBeachBackdrop />
      <LilyShower burstKey={`p2-${lilyBurst}`} />

      <div className="relative z-10 w-full max-w-[680px] animate-unfold">
        <div className="mb-5 flex items-center justify-between px-1">
          <button
            type="button"
            onClick={() => goToPage(1)}
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist/90 hover:text-mist transition border-b border-mist/40 hover:border-mist/85 pb-1"
          >
            ← Halaman Sebelumnya
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist/80">
            HAL. 2 / 2 · {CARD_CONTENT.date}
          </span>
        </div>

        <article
          className="letter-sheet-vintage relative w-full rounded-[3px] border border-[#9B7D58]/90 p-3 sm:p-5 shadow-[0_30px_76px_rgba(2,10,18,0.72)] text-[#2A1C12] overflow-hidden"
          style={{ backgroundImage: `url(${parchmentTexture})` }}
        >
          {/* Soft antique tea-stained edge burn & fold creases */}
          <div aria-hidden="true" className="letter-aged-overlay pointer-events-none absolute inset-0" />

          <div className="relative w-full border border-[#6E4D30]/35 px-4 py-6 sm:px-8 sm:py-8 flex flex-col items-center">
            <div className="pointer-events-none absolute inset-[5px] border border-[#8E6A44]/28" />

            {/* Comic keepsake tucked neatly onto the vintage parchment sheet */}
            <figure className="relative z-10 w-full max-w-[540px] flex flex-col items-center">
              <div className="w-full rounded-[3px] border border-[#8F704B]/65 bg-[#FAF4E8] p-2 sm:p-2.5 shadow-[0_14px_30px_rgba(44,26,10,0.28)]">
                <img
                  src={page2ComicImage}
                  alt="Komik permintaan maaf yang tulus"
                  className="w-full h-auto block rounded-[2px]"
                  loading="eager"
                />
              </div>

              {CARD_CONTENT.page2Caption && (
                <figcaption className="vintage-ink-crisp mt-6 px-2 text-center font-serif italic font-medium text-[17px] sm:text-[19.5px] leading-[1.68] text-[#180F09]">
                  {CARD_CONTENT.page2Caption}
                </figcaption>
              )}
            </figure>

            {CARD_CONTENT.page2Paragraphs && CARD_CONTENT.page2Paragraphs.length > 0 && (
              <section className="vintage-letter-body mt-6 w-full space-y-5 font-serif font-medium text-[17.5px] sm:text-[19.5px] leading-[1.78] text-[#180F09]">
                {CARD_CONTENT.page2Paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="whitespace-pre-line break-words">
                    {paragraph}
                  </p>
                ))}
              </section>
            )}
          </div>
        </article>

        <div className="mt-8 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
          <button
            type="button"
            onClick={() => goToPage(1)}
            className="w-full sm:w-auto font-mono font-medium text-[11px] sm:text-[12px] uppercase tracking-[0.2em] text-[#1A1008] bg-[#F2E5C9] hover:bg-[#FAF1DC] transition border border-[#B08D60] rounded-full px-6 py-3 shadow-[0_10px_28px_rgba(2,10,18,0.52)] min-h-[44px] flex items-center justify-center gap-2"
          >
            <span aria-hidden="true">←</span>
            <span>Kembali ke Halaman 1</span>
          </button>

          <button
            type="button"
            onClick={() => goToPage(0)}
            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#F4FAFF]/90 hover:text-white transition bg-[#061524]/55 hover:bg-[#061524]/75 border border-mist/35 hover:border-mist/70 rounded-full px-5 py-2.5 backdrop-blur-sm min-h-[42px]"
          >
            ← Kembali ke Amplop
          </button>
        </div>
      </div>
    </main>
  );
}
