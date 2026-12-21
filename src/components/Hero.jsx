import { Link } from 'react-router-dom';

const Hero = ({ onInquire }) => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-glow-backdrop"></div>
      <div className="hero-container">
        {/* Top Badges */}
        <div className="hero-pill-badge">
          <span className="pill-dot"></span>
          <span>100% Unencrypted Source Code • 7 Complete Codebases Included</span>
          <span className="pill-tag">v4.0.8 Ready</span>
        </div>

        {/* Main Heading */}
        <h1 className="hero-title">
          Launch Your Own Restaurant Tech SaaS with <span className="glow-gradient-text">Complete White-Label Rights</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle">
          Acquire the complete unencrypted source code for <strong>SavoryOps SaaS</strong>—a 7-platform AI-powered restaurant technology suite:
          <strong> Super Admin SaaS Panel</strong>, <strong>Owner &amp; Manager AI Copilot, Barcode/Scale POS, KDS, Stock Counts &amp; HRMS/ERP</strong>, <strong>SaaS Acquisition Landing Page</strong>,
          <strong> Dedicated AI-Search Restaurant Websites</strong>, <strong>Customer QR, Wallet &amp; Bill-Pay App (v4.0.8)</strong>, <strong>6-in-1 Adaptive Crew App (v4.0.8)</strong>, and
          <strong> Multi-Tenant Node.js + Gemini/OpenAI + AWS Backend</strong>. Zero royalties, 100% IP ownership, and custom development available on demand.
        </p>

        {/* Action Buttons */}
        <div className="hero-cta-group">
          <button onClick={() => (onInquire ? onInquire() : scrollTo('licensing'))} className="btn-hero-primary">
            <span>Explore Licensing Packages</span>
            <span className="arrow-icon">&rarr;</span>
          </button>
          <Link to="/platforms" className="btn-hero-secondary">
            <span>🧭 Explore All 7 Platforms</span>
          </Link>
          <a
            href="https://wa.me/917621908664?text=Hello%2C%20I%20would%20like%20to%20request%20a%20live%20demo%20of%20SavoryOps%20SaaS%20White%20Label"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hero-outline"
          >
            <span>Schedule Architect Walkthrough</span>
          </a>
        </div>

        {/* 4 Key Pillars Highlights */}
        <div className="hero-stats-grid">
          <div className="stat-card">
            <span className="stat-number">7 Codebases</span>
            <span className="stat-label">Complete SaaS Suite</span>
            <span className="stat-sub">Admin, Owner POS, Websites, 2 Apps &amp; API</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">6 Roles · 40 Reports</span>
            <span className="stat-label">AI-Powered Hospitality ERP</span>
            <span className="stat-sub">AI Copilot, Stock Counts, Barcodes, HRMS &amp; Loyalty</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">$0 Surcharges</span>
            <span className="stat-label">Keep 100% Revenue</span>
            <span className="stat-sub">Unencrypted IP with zero royalties ever</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">18 Languages</span>
            <span className="stat-label">Global + Native RTL</span>
            <span className="stat-sub">Arabic &amp; Farsi RTL + Route 53 Auto-DNS</span>
          </div>
        </div>

        {/* 3D Mockup Showcase */}
        <div className="hero-mockup-wrapper">
          <div className="mockup-frame">
            <img
              src="/images/hero-ecosystem.jpg"
              alt="SavoryOps Complete 7-Platform White-Label SaaS Ecosystem"
              className="hero-main-img"
              fetchPriority="high"
              decoding="async"
            />
            {/* Overlay Glass Tags */}
            <div className="floating-badge badge-pos">
              <span className="pulse-indicator"></span>
              <div>
                <strong>Owner AI Copilot &amp; 0ms CFD</strong>
                <p>AI Upsells, Barcode/Scale, Stock Counts &amp; 40 Reports</p>
              </div>
            </div>

            <div className="floating-badge badge-kds">
              <span className="pulse-indicator pulse-amber"></span>
              <div>
                <strong>Zero-Login Public KDS</strong>
                <p>Deal Split, ZPL/BT Labels &amp; ESC/POS Print</p>
              </div>
            </div>

            <div className="floating-badge badge-qr">
              <span className="pulse-indicator"></span>
              <div>
                <strong>AI Search, Wallets &amp; Bill Pay</strong>
                <p>Dedicated Website + Customer App v4.0.8</p>
              </div>
            </div>

            <div className="floating-badge badge-mobile">
              <span className="pulse-indicator pulse-blue"></span>
              <div>
                <strong>6-in-1 Staff Crew App</strong>
                <p>Waiter, Cashier, Chef, HeadChef, Host &amp; Driver</p>
              </div>
            </div>
          </div>
        </div>

        {/* Special Capabilities Highlight Bar */}
        <div className="hero-feature-highlights">
          <Link to="/platforms/customer-website" className="hero-hl-pill">
            <span className="hl-pill-icon">🌐</span>
            <span><strong>Dedicated Restaurant Website:</strong> AWS Route 53 auto-DNS, table bookings, Call Waiter &amp; 0% commission ordering &rarr;</span>
          </Link>
          <Link to="/platforms/backend-server" className="hero-hl-pill">
            <span className="hl-pill-icon">☁️</span>
            <span><strong>Multi-DB Cloud Engine:</strong> Isolated tenant DBs, AWS S3/SNS/Lambda, FCM/Expo Push &amp; Meta WhatsApp Cloud API &rarr;</span>
          </Link>
        </div>

        {/* Technologies Strip */}
        <div className="hero-tech-strip">
          <span className="tech-strip-label">ENGINEERED WITH VERIFIED PRODUCTION STACK:</span>
          <div className="tech-tags">
            <span className="tech-badge">React 18 &amp; 19</span>
            <span className="tech-badge">Vite 6–8</span>
            <span className="tech-badge">Node.js + Express 4.22</span>
            <span className="tech-badge">MongoDB Multi-DB</span>
            <span className="tech-badge">Gemini &amp; OpenAI AI Copilot</span>
            <span className="tech-badge">React Native 0.88 + Expo 58 (v4.0.8)</span>
            <span className="tech-badge">BroadcastChannel + FCM/Expo Push</span>
            <span className="tech-badge">Stripe · Razorpay · PayPal + Pay-by-QR</span>
            <span className="tech-badge">USB/Camera Barcodes + ZPL &amp; Bluetooth ESC/POS</span>
            <span className="tech-badge">AWS Route53 · S3 · SNS · Lambda</span>
            <span className="tech-badge">Meta WhatsApp Cloud API v21</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
