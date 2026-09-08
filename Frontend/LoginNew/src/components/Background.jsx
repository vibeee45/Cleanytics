export default function Background({ darkMode, accent }) {
  return <div className={`background ${darkMode ? 'background-dark' : ''}`} aria-hidden="true">
    <div className="data-flow-waves"><span className="data-wave wave-one" /><span className="data-wave wave-two" /><span className="data-wave wave-three" /></div>
    <svg className="data-flow-lines" viewBox="0 0 1600 900" preserveAspectRatio="none">
      <path d="M-80 650 C240 430 340 760 650 560 S1050 280 1680 470" />
      <path d="M-100 260 C250 430 430 90 760 300 S1160 650 1700 190" />
      <path d="M120 880 C360 610 640 780 880 560 S1290 410 1640 620" />
    </svg>
    <div className="data-flow-particles">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div>
    <div className="background-grid" />
    <div className={`float-cube cube-one ${accent.className}`} />
    <div className="float-cube cube-two" />
    <div className="signal-orbit orbit-one"><span /></div>
    <div className="signal-orbit orbit-two"><span /></div>
    <svg className="background-lines" viewBox="0 0 1400 800" preserveAspectRatio="none">
      <path d="M0 640 Q300 350 650 520 T1400 120" />
      <path d="M0 90 Q400 350 820 130 T1400 520" />
    </svg>
  </div>;
}
