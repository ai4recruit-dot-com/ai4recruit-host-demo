import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span>AI4r</span>ecruit</a>
        <a className="nav-link" href="#features">Explore platform <span>↗</span></a>
      </nav>

      <section className="hero wrap">
        <div className="eyebrow"><span className="pulse" /> THE NEXT CHAPTER OF HIRING</div>
        <h1>Hire with clarity.<br /><em>Choose with confidence.</em></h1>
        <p className="intro">Turn job descriptions into meaningful skills assessments, discover real candidate potential, and make better hiring decisions — all in one place.</p>
        <div className="actions">
          <a className="button primary" href="mailto:hello@ai4recruit.com">Get in touch <span>↗</span></a>
          <a className="button secondary" href="#features">See how it works</a>
        </div>
        <div className="proof">
          <div className="proof-mark">✳</div>
          <div><strong>Less guesswork. More evidence.</strong><small>Built for modern teams and campus hiring.</small></div>
        </div>
      </section>

      <section className="features wrap" id="features">
        <div className="section-head">
          <div><div className="eyebrow">ONE CONNECTED WORKFLOW</div><h2>From job brief to<br /><em>the right hire.</em></h2></div>
          <p>Every step is designed to make hiring more structured, fair, and straightforward.</p>
        </div>
        <div className="cards">
          <article className="card"><div className="number">01 / ASSESS</div><div className="symbol">⌘</div><h3>Skills-first assessments</h3><p>Convert job descriptions into focused assessments that measure what matters.</p></article>
          <article className="card"><div className="number">02 / VERIFY</div><div className="symbol">◎</div><h3>Confident evaluation</h3><p>Support online proctoring and review candidate performance with useful evidence.</p></article>
          <article className="card"><div className="number">03 / SELECT</div><div className="symbol">↗</div><h3>Clear next steps</h3><p>Compare candidates, run interviews, and move the right people toward offers.</p></article>
        </div>
      </section>

      <footer className="footer wrap"><a className="brand" href="#"><span>AI4r</span>ecruit</a><p>Better hiring starts with better evidence.</p><small>© {new Date().getFullYear()} AI4recruit. Demo website.</small></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
