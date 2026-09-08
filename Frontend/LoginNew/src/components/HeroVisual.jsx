import { BarChart3, Check, Database, Filter, Sparkles } from 'lucide-react';

export default function HeroVisual({ darkMode, accent }) {
  return <div className={`hero-visual ${darkMode ? 'hero-visual-dark' : ''} ${accent.className}`} aria-label="AI data cleaning visualization">
    <div className="hero-live-status"><i /> REAL-TIME DATA FLOW</div>
    <span className="hero-scan-beam" aria-hidden="true" />
    <div className="hero-visual-orb hero-visual-orb-one" />
    <div className="hero-visual-orb hero-visual-orb-two" />
    <svg className="hero-visual-lines" viewBox="0 0 520 320" aria-hidden="true">
      <path d="M34 154 C128 72 171 242 260 160 S397 74 486 154" />
      <path d="M34 184 C135 258 171 80 260 160 S397 248 486 184" />
    </svg>

    <div className="data-particles" aria-hidden="true">
      <i /><i /><i /><i /><i /><i />
    </div>

    <div className="data-glass-card raw-data-card">
      <span className="visual-card-label"><Database size={13} /> RAW DATA</span>
      <div className="raw-rows"><i /><i /><i /><i /></div>
      <small>messy rows</small>
    </div>

    <div className="cleaning-core">
      <div className="cleaning-core-ring" />
      <div className="cleaning-core-icon"><Filter size={22} /></div>
      <span><Sparkles size={11} /> AI CLEANING</span>
    </div>

    <div className="data-glass-card insight-data-card">
      <span className="visual-card-label"><BarChart3 size={13} /> SMART INSIGHTS</span>
      <div className="insight-bars"><i /><i /><i /><i /><i /></div>
      <small><Check size={11} /> clean data ready</small>
    </div>

    <div className="visual-flow-label flow-label-one">AI DATA CLEANING</div>
    <div className="visual-flow-label flow-label-two">CLEAN DATA</div>
  </div>;
}
