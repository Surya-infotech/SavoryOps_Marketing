
// Read demo restaurant website URL from .env (VITE_DEMO_USER_WEBSITE_URL)
const DEMO_USER_WEBSITE_URL =
  import.meta.env.VITE_DEMO_USER_WEBSITE_URL || 'https://harbourblue.savoryops.com/';

const comparisonRows = [
  {
    feature: 'Dine-In POS & Interactive 2D Floor Plan',
    savoryOps: '✅ Drag-and-drop 2D Floor Plan Designer, live occupied/available status, 7-Day × 16-Hour occupancy heatmaps & visual reservation table picker',
    foodlay: '❌ Completely Missing. Only supports Takeaway and Home Delivery',
    tabletrack: '⚠️ Basic table selector; lacks real-time floor status visual zoning'
  },
  {
    feature: 'Dedicated Restaurant Website & Storefront',
    badge: 'Turnkey Asset',
    savoryOps: '✅ Turnkey dedicated website per restaurant (Auto SSL) w/ AI Smart Dish Search & Cart Pairings, visual floor-plan reservations w/ deposits, VIP Memberships, Loyalty, Gift Cards, Cashback Wallets, 0% commission ordering & Stripe/Razorpay/PayPal checkout.',
    demoLink: DEMO_USER_WEBSITE_URL,
    demoLinkText: '🚀 Test Live Restaurant Website (Harbour Blue) ↗',
    foodlay: '❌ Single-page template only. No standalone dedicated restaurant websites per client, no online table reservations, and zero custom domain mapping.',
    tabletrack: '❌ No Public Restaurant Website. Completely missing customer-facing storefront or reservation website; restricted to backend internal POS.'
  },
  {
    feature: 'Table QR Ordering',
    savoryOps: '✅ Turnkey per-table QR scan-to-order with live modifiers & instant kitchen firing',
    foodlay: '❌ Fake feature. 1 static branch code; view-only PDF menu; 0 scan-to-order',
    tabletrack: '⚠️ Fragmented add-on; lacks duplicate table order locking'
  },
  {
    feature: 'Automated WhatsApp & Real-Time Alerts',
    badge: 'Meta Cloud API',
    savoryOps: '✅ Automated WhatsApp digital receipts, kitchen status milestones, table booking confirmations, loud KDS chimes & nightly owner Z-Reports',
    foodlay: '❌ Manual SMS only with expensive third-party carrier setups; no WhatsApp bot or automation',
    tabletrack: '❌ Generic email notifications only; completely missing WhatsApp integration'
  },
  {
    feature: 'Recipe BOM, Stock Counts & Barcode/Scale POS',
    savoryOps: '✅ Automated Recipe BOM + Physical Stock Counts (blind audits & offline mobile camera scanning) + EAN-13 scale barcodes & tare-weight selling (kg/g/lb)',
    foodlay: '❌ None. Only counts finished menu items; no recipe BOM, scale barcodes, or stock counts',
    tabletrack: '❌ Finished item deduction only; no sub-ingredient BOM or mobile stock counts'
  },
  {
    feature: 'Kitchen KOT Privacy (Price-Free)',
    savoryOps: '✅ Strips dish prices completely from kitchen slips for staff privacy and confidentiality',
    foodlay: '❌ No interactive KDS; generic basic print slips only',
    tabletrack: '❌ Author confirmed: "Printing without price is not available"'
  },
  {
    feature: 'Direct ESC/POS & Barcode Label Studio Printing',
    savoryOps: '✅ Silent Web Bluetooth ESC/POS receipts + Barcode Label Studio (40×30–100×50mm Thermal, ZPL Network Printers & Bluetooth) + Custom Print Designer',
    foodlay: '⚠️ Manual browser dialog; cannot auto-print orders on arrival',
    tabletrack: '❌ Requires dedicated desktop PC running 24/7 or pops web print dialog'
  },
  {
    feature: '6-in-1 Staff & Customer Mobile Apps (v4.0.8)',
    savoryOps: '✅ Full React Native/Expo v4.0.8 code: Waiter (AI Upsells, Call Alerts & Guest Insights), Cashier (Barcodes, Weight, AI Upsells, Shifts, Z-Reports, Gift Cards & Pay-by-QR), Head Chef, Chef, Host (Floor-Plan Bookings), Driver + Offline Stock Counts, HRMS & User App (AI Smart Search, Bill Pay & Wallets)',
    foodlay: '❌ Only generic admin/driver; no waiter, host, head chef or cashier shift tools',
    tabletrack: '❌ Customer & Driver source code withheld behind external paywalls'
  },
  {
    feature: '40 Reports, AI Copilot & Insights, HRMS & Fixed Assets',
    savoryOps: '✅ 40 owner reports + Built-In AI Operations Copilot, Reorder/Demand Insights (1-click POs), AI Copywriter, HRMS/Payroll, Customer 360° & Audit Diffs',
    foodlay: '❌ Promised in delayed v5.0 update; missing accounting & asset reconciliation',
    tabletrack: '❌ Unstyled raw CSV export only; deleting orders wipes audit trail'
  },
  {
    feature: 'Source Code & DRM Freedom',
    savoryOps: '✅ 100% Unencrypted Source Code. Self-hosted, zero IP lockouts, zero phone-home DRM',
    foodlay: '⚠️ Delayed updates and paywalled offline POS modules',
    tabletrack: '❌ Proprietary S3 auto-updater with 403 errors and IP lockouts'
  }
];

const CompetitorComparison = () => {
  return (
    <section id="comparison" className="section-comparison">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header-center">
          <span className="badge-green">Technical Due Diligence</span>
          <h2 className="section-title">
            Why SavoryOps Beats <span className="glow-gradient-text">CodeCanyon Competitors</span>
          </h2>
          <p className="section-description">
            We audited over 500 verified buyer complaints on competitor systems (FoodLay, TableTrack, Bhojon). 
            Here is how SavoryOps delivers production-grade hospitality architecture where others failed.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="table-scroll-hint">
          <span>👈 Swipe horizontally to view full technical matrix 👉</span>
        </div>
        <div className="comparison-table-wrapper glass-panel">
          <table className="comparison-table">
            <thead>
              <tr>
                <th className="th-feature">Critical Restaurant Capability</th>
                <th className="th-savoryops">
                  <div className="th-brand-header">
                    <img src="/logo.png" alt="SavoryOps" className="th-logo" />
                    <span>SavoryOps SaaS</span>
                  </div>
                  <span className="badge-gold">100% Fulfilled Natively</span>
                </th>
                <th className="th-competitor">
                  <span>FoodLay (dayonesoft)</span>
                  <span className="th-sub">CodeCanyon</span>
                </th>
                <th className="th-competitor">
                  <span>TableTrack (Froiden)</span>
                  <span className="th-sub">CodeCanyon</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'row-even' : 'row-odd'}>
                  <td className="td-feature">
                    <strong>{row.feature}</strong>
                    {row.badge && <span className="feature-row-badge">{row.badge}</span>}
                  </td>
                  <td className="td-savoryops">
                    <div className="savoryops-cell-content">
                      <span>{row.savoryOps}</span>
                      {row.demoLink && (
                        <a
                          href={row.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="table-demo-btn"
                        >
                          <span>{row.demoLinkText || '🚀 Launch Live Demo &rarr;'}</span>
                        </a>
                      )}
                    </div>
                  </td>
                  <td className="td-competitor td-comp-red">
                    <span>{row.foodlay}</span>
                  </td>
                  <td className="td-competitor td-comp-red">
                    <span>{row.tabletrack}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Banner */}
        <div className="comparison-callout glass-panel">
          <div className="callout-text">
            <strong>Ready to inspect the actual codebase yourself?</strong>
            <p>Schedule a live 1-on-1 architecture walkthrough with our lead engineers.</p>
          </div>
          <a
            href="https://wa.me/917621908664?text=Hi%2C%20I%20would%20like%20to%20schedule%20a%20technical%20codebase%20walkthrough%20for%20SavoryOps"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-callout-action"
          >
            Schedule Code Review &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default CompetitorComparison;
