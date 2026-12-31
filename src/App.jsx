import React, { useRef, useState } from 'react';
import { CARD_CONTENT } from './cardContent';

const STARS = [
  { top: '6%', left: '8%', size: 2.5, dur: '3.8s', delay: '0.2s' },
  { top: '11%', left: '22%', size: 2, dur: '4.6s', delay: '1.1s' },
  { top: '8%', left: '37%', size: 3, dur: '5.2s', delay: '0.6s' },
  { top: '18%', left: '49%', size: 2, dur: '3.5s', delay: '2.0s' },
  { top: '13%', left: '63%', size: 2.5, dur: '4.1s', delay: '0.9s' },
  { top: '23%', left: '14%', size: 2, dur: '4.9s', delay: '1.6s' },
  { top: '29%', left: '31%', size: 1.8, dur: '3.9s', delay: '2.4s' },
  { top: '27%', left: '72%', size: 2.5, dur: '4.4s', delay: '0.4s' },
  { top: '34%', left: '85%', size: 2, dur: '5.4s', delay: '1.8s' },
  { top: '38%', left: '6%', size: 2, dur: '4.2s', delay: '2.8s' },
  { top: '16%', left: '92%', size: 2.5, dur: '3.6s', delay: '0.7s' },
  { top: '41%', left: '56%', size: 1.8, dur: '4.7s', delay: '1.3s' },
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
      {/* Twinkling stars */}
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
              animationDuration: s.dur,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      {/* Moon & shimmer path */}
      <div aria-hidden="true" className="moon-halo" />
      <div aria-hidden="true" className="moon-disc" />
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

        {/* Foamy surf washing onto the sand */}
        <svg className="wave-svg wave-surf" viewBox="0 0 1440 400" preserveAspectRatio="none">
          <path
            fill="rgba(182, 224, 244, 0.28)"
            d="M0,334 C320,312 580,352 720,330 C890,304 1160,350 1440,332 L1440,400 L0,400 Z"
          />
          <path
            fill="none"
            stroke="rgba(236, 250, 255, 0.65)"
            strokeWidth="2.5"
            d="M0,334 C320,312 580,352 720,330 C890,304 1160,350 1440,332"
          />
        </svg>

        {/* Sandy shoreline */}
        <div className="beach-sand" />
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

export default function App() {
  const [opened, setOpened] = useState(false);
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

  const handleOpenLetter = () => {
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const transformStyle = `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;
  const transitionStyle = tilt.active
    ? 'transform 0.14s ease-out'
    : 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)';

  // ========== VIEW 1: 3D FRONT COVER ==========
  if (!opened) {
    return (
      <main className="night-ocean-stage relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-10 sm:px-8 overflow-hidden">
        <NightBeachBackdrop />

        <div className="relative z-10 w-full max-w-[560px] flex flex-col items-center">
          <div
            ref={stageRef}
            className="scene-3d relative w-full cursor-pointer select-none focus:outline-none touch-none"
            role="button"
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onClick={handleOpenLetter}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setOpened(true);
              }
            }}
            aria-label="Ketuk untuk membuka surat"
          >
            <div
              aria-hidden="true"
              className="contact-shadow absolute left-[8%] right-[8%] -bottom-8 h-12 rounded-full transition-transform duration-300"
              style={{
                transform: `translateX(${-tilt.ry * 1.1}px) scale(${tilt.active ? 0.96 : 1})`,
                opacity: tilt.active ? 0.82 : 0.68,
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
              <div className="slab-edge slab-right" />
              <div className="slab-edge slab-left" />
              <div className="slab-edge slab-top" />
              <div className="slab-edge slab-bottom" />

              <section className="card-face card-face-front cardstock absolute inset-0 rounded-[3px] border border-rule/90 p-3 sm:p-4 shadow-[0_24px_56px_rgba(2,10,18,0.62)]">
                <div
                  className="foil-glare absolute inset-0 rounded-[3px]"
                  style={{
                    opacity: tilt.active ? 0.65 : 0.18,
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(235,248,255,0.9) 0%, rgba(235,248,255,0) 58%)`,
                  }}
                />

                <div className="relative h-full w-full border border-ink/20 px-5 py-5 sm:px-8 sm:py-7 flex flex-col justify-between text-ink transform-style-3d">
                  <div className="pointer-events-none absolute inset-[5px] border border-seaAccent/35" />

                  <div className="flex items-center justify-between border-b border-ink/12 pb-2.5 z-layer-1">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.22em] text-inkMuted uppercase">
                      {CARD_CONTENT.edition}
                    </span>
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-inkMuted uppercase">
                      {CARD_CONTENT.issueNo}
                    </span>
                  </div>

                  <div className="text-center my-auto px-2 z-layer-2">
                    <svg
                      viewBox="0 0 64 40"
                      className="sea-relief mx-auto mb-3 sm:mb-4 h-7 w-11 sm:h-8 sm:w-12 text-seaAccent"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    >
                      <path d="M6 16 C16 6, 26 26, 36 16 C46 6, 52 22, 58 14" />
                      <path d="M10 26 C20 16, 30 36, 40 26 C50 16, 54 28, 58 24" opacity="0.65" />
                    </svg>

                    <h1 className="letterpress font-serif text-4xl sm:text-6xl italic font-medium tracking-tight text-ink leading-none">
                      {CARD_CONTENT.frontTitle}
                    </h1>
                    <p className="mt-2.5 sm:mt-3 font-serif text-sm sm:text-base text-inkMuted tracking-wide">
                      {CARD_CONTENT.frontSubtitle}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="wax-seal-3d z-layer-2 absolute bottom-12 right-5 sm:bottom-14 sm:right-7 h-9 w-9 sm:h-11 sm:w-11 rounded-full flex items-center justify-center border border-[#BEE5F8]/35"
                  >
                    <span className="font-serif italic text-sm sm:text-base text-[#EEF7FC] tracking-wider">
                      {CARD_CONTENT.sealInitial}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-ink/12 pt-2.5 z-layer-1">
                    <span className="font-serif text-xs sm:text-sm italic text-ink truncate max-w-[60%]">
                      To: {CARD_CONTENT.to}
                    </span>
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.18em] text-inkMuted uppercase">
                      {CARD_CONTENT.date}
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setOpened(true)}
              className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-mist/85 hover:text-mist transition border-b border-mist/35 hover:border-mist/80 pb-1 min-h-[36px]"
            >
              Ketuk kartu untuk membaca →
            </button>
          </div>
        </div>
      </main>
    );
  }

  // ========== VIEW 2: LONG UNFOLDED LETTER ==========
  return (
    <main className="night-ocean-stage relative min-h-[100dvh] w-full flex flex-col items-center px-4 py-8 sm:px-6 sm:py-12">
      <NightBeachBackdrop />

      <div className="relative z-10 w-full max-w-[660px] animate-unfold">
        <div className="mb-5 flex items-center justify-between px-1">
          <button
            type="button"
            onClick={() => {
              setOpened(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist/85 hover:text-mist transition border-b border-mist/35 hover:border-mist/80 pb-1"
          >
            ← Tutup Surat
          </button>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist/65">
            {CARD_CONTENT.date}
          </span>
        </div>

        <article className="letter-sheet relative w-full rounded-[3px] border border-rule/90 p-3 sm:p-5 shadow-[0_28px_70px_rgba(2,10,18,0.68)] text-ink">
          <div className="relative w-full border border-ink/20 px-5 py-7 sm:px-10 sm:py-10">
            <div className="pointer-events-none absolute inset-[5px] border border-seaAccent/35" />

            <header className="flex items-start justify-between gap-4 border-b border-ink/15 pb-6 mb-7">
              <div className="pt-1">
                <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-inkMuted mb-1.5">
                  {CARD_CONTENT.edition} · {CARD_CONTENT.issueNo}
                </p>
                <p className="font-serif text-2xl sm:text-3xl italic font-medium text-ink leading-tight">
                  {CARD_CONTENT.greeting}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-inkMuted">
                  {CARD_CONTENT.city}
                </p>
              </div>

              <StampImage src={CARD_CONTENT.stampImage} />
            </header>

            <section className="space-y-5 font-serif text-[17px] sm:text-[19px] leading-[1.72] text-ink/92">
              {CARD_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="whitespace-pre-line break-words">
                  {paragraph}
                </p>
              ))}
            </section>

            <footer className="mt-10 pt-6 border-t border-ink/15 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-inkMuted mb-1">
                  {CARD_CONTENT.closing}
                </p>
                <p className="font-serif text-2xl italic font-medium text-ink">
                  {CARD_CONTENT.from}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="wax-seal-3d h-11 w-11 sm:h-12 sm:w-12 rounded-full flex items-center justify-center border border-[#BEE5F8]/35 shrink-0"
              >
                <span className="font-serif italic text-base sm:text-lg text-[#EEF7FC] tracking-wider">
                  {CARD_CONTENT.sealInitial}
                </span>
              </div>
            </footer>
          </div>
        </article>

        <div className="mt-8 mb-4 flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              setOpened(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-mist/80 hover:text-mist transition border-b border-mist/35 hover:border-mist/80 pb-1 min-h-[36px]"
          >
            ← Kembali ke Sampul Depan
          </button>
        </div>
      </div>
    </main>
  );
}
