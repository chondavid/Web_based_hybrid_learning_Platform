import React from 'react';

const row1 = [
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
];

const row2 = [
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
];

function MarqueeRow({ items, direction = 'left', speed = '28s' }) {
  return (
    <div className="fade-rail">
      <div
        className="track"
        style={{
          animationName: direction === 'left' ? 'slide-left' : 'slide-right',
          animationDuration: speed,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }}
      >
        {[...items, ...items].map((tech, i) => (
          <div key={i} className="chip">
            <img src={tech.logo} alt={tech.name} />
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        .marquee-section {
          width: 100%;
          display: flex;
          flex-direction: column;
        }

        .fade-rail {
          width: 100%;
          position: relative;
          overflow: hidden;
          padding: 4px 0;
        }

        .fade-rail::before,
        .fade-rail::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          width: 500px;
          z-index: 2;
          pointer-events: none;
        }
        .fade-rail::before {
          left: 0;
          background: linear-gradient(to right, #f8fafc, transparent);
        }
        .fade-rail::after {
          right: 0;
          background: linear-gradient(to left, #f8fafc, transparent);
        }

        .fade-rail:hover .track {
          animation-play-state: paused;
        }

        .track {
          display: flex;
          width: max-content;
          gap: 10px;
        }

        @keyframes slide-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        @keyframes slide-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }

        .chip {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          background: rgba(255, 255, 255, 0.04);
          border: 0.5px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          cursor: default;
          white-space: nowrap;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
          font-family: 'Segoe UI', sans-serif;
        }

        .chip:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .chip img {
          width: 50px;
          height: 50px;
          object-fit: contain;
        }

        .chip span {
          font-size: 15px;
          font-weight: 500;
          color: #cbd5e1;
        }

        .divider {
          border: none;
          border-top: 0.5px solid rgba(255, 255, 255, 0.08);
          width: 100%;
          margin: 0.25rem 0;
        }
      `}</style>
      <div className="marquee-section">
      <MarqueeRow items={row1} direction="left" speed="28s" />
        {/* <MarqueeRow items={row1} direction="left"  speed="28s" /> */}
        <hr className="divider" />
        <MarqueeRow items={row2} direction="right" speed="28s" />
      </div>
    </>
  );
}