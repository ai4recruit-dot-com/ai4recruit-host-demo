
import React from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";
import "./style.css";

function Layout({ children }) {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">AI4recruit</Link>
        <div>
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <a href="mailto:hello@ai4recruit.com">Contact</a>
        </div>
      </nav>

      {children}

      <footer>
        © 2026 AI4recruit. All rights reserved.
      </footer>
    </>
  );
}

// HOME PAGE
function Home() {
  return (
    <section className="container">
      <span className="tag">SMARTER HIRING STARTS HERE</span>
      <h1>Hire with clarity.<br />
        <span>Choose with confidence.</span>
      </h1>
      <p>
        Turn job descriptions into skills assessments,
        evaluate candidates and make smarter hiring decisions.
      </p>
      <Link className="btn" to="/features">
        Explore Features →
      </Link>
    </section>
  );
}

// FEATURES PAGE
function Features() {
  return (
    <section className="container">
      <span className="tag">OUR PLATFORM</span>
      <h1>Powerful hiring.<br />
        <span>Made simple.</span>
      </h1>

      <div className="cards">
        <article>
          <h3>01. Skills Assessment</h3>
          <p>Convert job descriptions into skills tests.</p>
        </article>
        <article>
          <h3>02. Online Proctoring</h3>
          <p>Monitor candidate assessments online.</p>
        </article>
        <article>
          <h3>03. Smart Ranking</h3>
          <p>Rank candidates using performance evidence.</p>
        </article>
      </div>

      <Link className="btn" to="/">← Back Home</Link>
    </section>
  );
}

// 404 PAGE
function NotFound() {
  return (
    <section className="container notfound">
      <h1>404</h1>
      <h2>Page Not Found!</h2>
      <p>Sorry, the page you are looking for doesn't exist.</p>
      <Link className="btn" to="/">Go to Homepage →</Link>
    </section>
  );
}

// ROUTER
function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);