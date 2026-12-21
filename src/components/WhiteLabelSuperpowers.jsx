
const superpowers = [
  {
    icon: '🌐',
    title: 'AWS Route 53 Custom Domain & Multi-Tenant DNS',
    image: '/images/features/asset-management.jpg',
    tagline: 'Your Brand, Your URL, Automated DNS',
    desc: 'Host the entire cloud platform under pos.yourbrand.com, app.yourbrand.com, or auto-provision branded tenant & restaurant website subdomains via built-in AWS Route 53 helpers.',
    bullets: [
      'Automated Route 53 CNAME provisioning for tenant portals & websites',
      '4-tier MongoDB database isolation preventing cross-tenant data leaks',
      'Seamless multi-business, multi-branch & franchise governance'
    ]
  },
  {
    icon: '🎨',
    title: '100% Visual Theme & Logo Freedom',
    image: '/images/features/staff-management.jpg',
    tagline: 'Zero Watermark, Zero SavoryOps Traces',
    desc: 'Embed your corporate logo, custom primary/secondary color palette, dark/light themes, and custom splash screens across all user interfaces.',
    bullets: [
      'Upload your own logo, app icons, and browser favicons',
      'Custom brand color hex codes applied platform-wide',
      'Zero watermark, zero attribution, and zero trace of SavoryOps'
    ]
  },
  {
    icon: '📱',
    title: 'Branded iOS & Android Mobile Apps',
    image: '/images/posts/Post_05_Customer_Engagement_5Star_Reviews.jpg',
    tagline: 'Published on YOUR Google Play & App Store',
    desc: 'Publish customized React Native mobile applications on Google Play Store & Apple App Store under your own corporate developer account.',
    bullets: [
      'Custom package IDs (e.g., com.yourcompany.pos) — v4.0.8 Expo SDK 58',
      '6-role Crew App w/ AI Upsells, Offline Stock Counts, Barcodes & HRMS',
      'Customer App w/ AI Smart Search, QR, Wallets, Floor Plans & Bill Pay'
    ]
  },
  {
    icon: '💻',
    title: '100% Unencrypted Full Source Code',
    image: '/images/posts/Post_03_Staff_Accuracy_Zero_Cashier_Theft.jpg',
    tagline: 'Perpetual Commercial IP Ownership',
    desc: 'Get full access to all uncompiled source code across all 7 SavoryOps repositories. No IonCube, no obfuscation, no remote kill-switches.',
    bullets: [
      'Full uncompiled React 18/19, Vite, Node.js/Express & Expo React Native code',
      'Complete MongoDB Mongoose schemas, 15+ seeders & AWS Lambda templates',
      'Total freedom to build custom integrations and client features'
    ]
  },
  {
    icon: '💳',
    title: 'Your Payment Gateway & Pricing Plans',
    image: '/images/features/finance-management.jpg',
    tagline: 'Keep 100% of Your Software MRR',
    desc: 'Connect your own Stripe, Razorpay, PayPal, or regional gateway. Set your own subscription packages and collect 100% of customer payments directly.',
    bullets: [
      'Zero revenue share: keep 100% of your software MRR',
      'Create custom monthly, annual, or lifetime subscription tiers',
      'Client payments deposit straight into your corporate bank account'
    ]
  },
  {
    icon: '🚀',
    title: 'Direct Ordering: Zero Aggregator Cuts',
    image: '/images/posts/Post_06_Direct_Ordering_Zero_Commission.jpg',
    tagline: 'Save Restaurants 30% Delivery Fees',
    desc: 'Empower restaurant clients with direct digital QR ordering, takeaway, and delivery, eliminating the punitive 25-30% commissions charged by delivery aggregators.',
    bullets: [
      'Commission-free ordering w/ AI Smart Search, Cart Pairings & OrderPayBillModal',
      'Built-in Customer 360°, VIP Memberships, Loyalty, Gift Cards & Cashback Wallets',
      'Direct delivery dispatch mode & Floor-Plan reservations with deposits'
    ]
  },
  {
    icon: '🌐',
    title: 'Dedicated Restaurant Website for Each Venue',
    image: '/images/worldwide-partnership.jpg',
    tagline: 'Custom Domain, Online Booking & Storefront',
    desc: 'Equip every restaurant client with their own dedicated, SEO-optimized website on their custom domain—complete with visual floor-plan table bookings, VIP Memberships, Loyalty Rewards, Gift Cards, Cashback Wallets & 0% commission ordering.',
    bullets: [
      'Dedicated website with custom domain/subdomain mapping & auto SSL',
      'Visual Floor-Plan table reservations with online deposits & WhatsApp confirmation',
      'Built-in Memberships, Loyalty, Gift Cards, Cashback & Stripe/Razorpay/PayPal checkout'
    ]
  },
  {
    icon: '💬',
    title: 'Automated WhatsApp & Real-Time Push Notifications',
    image: '/images/posts/Post_05_Customer_Engagement_5Star_Reviews.jpg',
    tagline: 'Direct-to-Customer Updates on WhatsApp',
    desc: 'Engage customers on the messaging app they use daily. Automatically dispatch order receipts, cooking milestones, live delivery tracking links, and table booking alerts directly via WhatsApp.',
    bullets: [
      'Instant WhatsApp order confirmation with itemized digital bill link',
      'Real-time kitchen progress & driver GPS dispatch updates',
      'Table reservation booking confirmations & reminder alerts',
      'Owner daily sales summary & register closing Z-Report on WhatsApp'
    ]
  }
];

const WhiteLabelSuperpowers = () => {
  return (
    <section id="white-label-rights" className="section-superpowers">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header-center">
          <span className="badge-green">White-Label Rights &amp; Reseller Autonomy</span>
          <h2 className="section-title">
            Built for Agencies, Resellers &amp; <span className="glow-gradient-text">Hospitality SaaS Entrepreneurs</span>
          </h2>
          <p className="section-description">
            Everything you need to launch a profitable B2B restaurant technology business under your own brand identity. 
            No developer royalties, no vendor lock-in, and 100% recurring revenue retention.
          </p>
        </div>

        {/* Superpowers Grid */}
        <div className="superpowers-grid">
          {superpowers.map((sp, idx) => (
            <div key={idx} className="superpower-card glass-panel-interactive">
              <div className="sp-img-wrapper">
                <img src={sp.image} alt={sp.title} className="sp-img" loading="lazy" decoding="async" />
                <span className="sp-icon-badge">{sp.icon}</span>
              </div>
              <div className="sp-body">
                <span className="sp-tagline">{sp.tagline}</span>
                <h3 className="sp-title">{sp.title}</h3>
                <p className="sp-desc">{sp.desc}</p>
                <div className="sp-bullets">
                  {sp.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="sp-bullet-item">
                      <span className="sp-bullet-check">✓</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhiteLabelSuperpowers;
