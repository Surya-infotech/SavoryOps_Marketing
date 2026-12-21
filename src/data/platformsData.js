// Comprehensive, code-verified specification data for all 7 SavoryOps SaaS platforms.
// Shared across PlatformEcosystem (homepage), Navbar mega-menu, and /platforms Explorer.

export const DEMO_URLS = {
  superAdmin: import.meta.env.VITE_DEMO_SUPER_ADMIN_URL || 'https://adminpanel.savoryops.com',
  ownerPanel: import.meta.env.VITE_DEMO_OWNER_PANEL_URL || 'https://website.savoryops.com/signin',
  userApp: import.meta.env.VITE_DEMO_USER_APP_URL || 'https://play.google.com/store/apps/details?id=com.savoryops',
  employeeApp: import.meta.env.VITE_DEMO_EMPLOYEE_APP_URL || 'https://play.google.com/store/apps/details?id=com.savoryops.employeeapp',
  landingPage: import.meta.env.VITE_DEMO_LANDING_PAGE_URL || 'https://website.savoryops.com',
  restaurantWebsite: import.meta.env.VITE_DEMO_USER_WEBSITE_URL || 'https://harbourblue.savoryops.com/',
};

export const SUPPORTED_LANGUAGES = [
  { name: 'English', code: 'GB', rtl: false },
  { name: 'Arabic', code: 'SA', rtl: true },
  { name: 'Farsi (Persian)', code: 'IR', rtl: true },
  { name: 'Spanish', code: 'ES', rtl: false },
  { name: 'French', code: 'FR', rtl: false },
  { name: 'German', code: 'DE', rtl: false },
  { name: 'Italian', code: 'IT', rtl: false },
  { name: 'Portuguese', code: 'PT', rtl: false },
  { name: 'Portuguese (Brazil)', code: 'BR', rtl: false },
  { name: 'Dutch', code: 'NL', rtl: false },
  { name: 'Greek', code: 'GR', rtl: false },
  { name: 'Polish', code: 'PL', rtl: false },
  { name: 'Romanian', code: 'RO', rtl: false },
  { name: 'Russian', code: 'RU', rtl: false },
  { name: 'Turkish', code: 'TR', rtl: false },
  { name: 'Estonian', code: 'EE', rtl: false },
  { name: 'Chinese (Simplified)', code: 'CN', rtl: false },
  { name: 'Chinese (Traditional)', code: 'TW', rtl: false },
];

export const EMPLOYEE_ROLES = [
  {
    id: 'waiter',
    title: 'Waiter',
    icon: '🍽️',
    badge: 'Tableside & Floor',
    summary: 'Fast tableside ordering, table QR scanning, customer 360° guest insights, and instant call alerts.',
    screens: ['Home Menu & Categories', 'Table Selection Modal', 'QR Scanner', 'Guest Insights Strip', 'Cart + AI Upsell Strip', 'Active Orders'],
    capabilities: [
      'Tableside order taking with AI Upsell Strip pairings, modifiers, weight items & loyalty awareness',
      'Live Guest Insights Strip displaying Customer 360° visit history, loyalty points, tags & preferences',
      'Live Waiter Call Alert Banner fed by Firebase/Expo Push + 15s background polling',
      '1-tap "On My Way" acknowledgement clearing guest assistance requests across branch staff',
      'Per-table QR code scanning, shared billing calculator core & HRMS Time Clock / Schedule / Payslips',
    ],
  },
  {
    id: 'cashier',
    title: 'Cashier',
    icon: '💳',
    badge: 'Mobile POS, Barcodes & Shifts',
    summary: 'Mobile POS with AI upsells, camera barcode & EAN-13 scale scan, weight entry, split wallet checkout, Pay-by-QR, and Z-Reports.',
    screens: ['Cashier Home', 'BarcodeQuickScanBar & Scanner', 'Cashier Cart + AI Upsells', 'Pay-by-QR & Gift Card Modals', 'Shift Manager & Z-Report Modals', 'Stock Count Scan Screen'],
    capabilities: [
      'Integrated Cashier Shift Bar with live expected cash drawer balance & HRMS Time Clock access',
      'Camera Barcode & EAN-13 Weighing Scale scanning + gross/tare weight item entry + AI Upsell Strip',
      'Split Checkout with Gift Cards, Cashback Wallet, Coupons, Loyalty Rewards & Pay-by-QR Links',
      'POS Station selector, Open Float, Cash In/Out logs & Blind/Standard Close Shift Z-Reports',
      'Offline-capable Physical Stock Count camera barcode scanning when granted inventory permissions',
    ],
  },
  {
    id: 'head-chef',
    title: 'Head Chef',
    icon: '👨‍🍳',
    badge: 'Kitchen & Stock Audits',
    summary: 'Kitchen analytics charts, station oversight, chef assignment, KOT pipeline, and mobile stock count audits.',
    screens: ['Head Chef Dashboard (Gifted Charts)', 'Kitchen Command & Station Board', 'Chef Team List', 'Stock Count List & Scan'],
    capabilities: [
      'Visual kitchen metrics and order throughput charts via Gifted Charts',
      'Comprehensive Kitchen management board monitoring prep stations & active KOT tickets',
      'Assign incoming KOT items to individual line chefs and track station readiness',
      'Run mobile Physical Stock Counts with camera barcode scanning & offline queue sync + HRMS access',
    ],
  },
  {
    id: 'chef',
    title: 'Chef',
    icon: '🔥',
    badge: 'Line Preparation',
    summary: 'Focused line-cook view showing assigned KOT tickets, prep instructions, and HRMS self-service.',
    screens: ['Chef Home Overview', 'Assigned KOT Queue', 'Order Ticket Details', 'HRMS Time Clock & Payslips'],
    capabilities: [
      'Real-time push alert when Head Chef assigns a new KOT ticket',
      'Clear view of item quantities, modifiers, allergen/cooking notes & table context',
      '1-tap ticket status updates notifying Head Chef and service staff immediately',
    ],
  },
  {
    id: 'host',
    title: 'Host',
    icon: '🪑',
    badge: 'Front-of-House',
    summary: 'Manage guest seating, visual floor-plan reservation creation, deposit tracking, and table readiness.',
    screens: ['Host Home Overview', 'Reservations Queue', 'Add Reservation & Floor Plan Picker', 'Reservation Detail & Status'],
    capabilities: [
      'Real-time push alerts on new, updated, or cancelled guest table reservations',
      'Create walk-in or advance reservations using the visual Floor Plan Picker & time-slot locks',
      'Track party sizes, reservation deposits, special requests & seating areas synced to Owner & Guest',
    ],
  },
  {
    id: 'delivery-driver',
    title: 'Delivery Driver',
    icon: '🛵',
    badge: 'Last-Mile Dispatch',
    summary: 'Dedicated delivery queue with customer address details, order summaries, and doorstep completion.',
    screens: ['Driver Home Dashboard', 'Assigned Delivery Orders', 'Delivery Order Detail'],
    capabilities: [
      'Instant Expo push notification when an order is assigned for delivery',
      'Full customer phone, street/tower/apartment address & payment collection details',
      'Update delivery lifecycle stages (Picked Up, Out for Delivery, Delivered) triggering customer push & WhatsApp receipt',
    ],
  },
];

export const REPORT_CATEGORIES = [
  {
    id: 'sales',
    title: 'Sales, Financial & Marketing',
    count: 19,
    color: 'emerald',
    reports: [
      { name: 'Revenue Report', desc: 'Gross vs. net revenue trends, discounts, and order volume across dates' },
      { name: 'Day Close Report', desc: 'Consolidated end-of-day register summary, tax totals, and print/PDF export' },
      { name: 'Register Shift Report', desc: 'Station-by-station opening float, cash movements, variance, and blind close audit' },
      { name: 'Branch-Wise Report', desc: 'Side-by-side revenue, order count, and margin comparison across outlets' },
      { name: 'Date-Wise Report', desc: 'Granular daily sales ledger with fiscal boundary filtering' },
      { name: 'Tax-Wise Report', desc: 'Item, order-type, and branch tax breakdown for GST/VAT/fiscal filing' },
      { name: 'Payment Mode Report', desc: 'Collection split across Cash, Card, UPI, Online, Wallet, and Gift Cards' },
      { name: 'Gateway Transactions Report', desc: 'Audit online Stripe, Razorpay & PayPal payments across orders, deposits, gift cards & refunds' },
      { name: 'Additional Charges Report', desc: 'Service fees, packaging, and special-day surcharge revenue tracking' },
      { name: 'Profit & Loss (P&L) Report', desc: 'Sales revenue minus Recipe BOM COGS and operational expenses' },
      { name: 'Expense & Income Report', desc: 'Categorized operating inflows/outflows with branch attribution' },
      { name: 'AP Aging Report', desc: 'Accounts payable aging buckets for unpaid supplier purchase invoices' },
      { name: 'Supplier Spend & Statements', desc: 'Vendor-wise procurement totals and detailed supplier statement drill-downs' },
      { name: 'Order Cancellation Report', desc: 'Audited cancellations, void reasons, and lost revenue tracking' },
      { name: 'Coupon Usage Report', desc: 'Promo redemptions, total discount given, attributed order revenue & unique codes used' },
      { name: 'Membership Revenue & Perks Report', desc: 'Active VIP members, plan signups, renewals, item allowance usage & member savings' },
      { name: 'Loyalty & Rewards Ledger Report', desc: 'Points earned, catalog reward redemptions, active balances & branch reward ROI' },
      { name: 'Gift Card Liability Report', desc: 'Issued digital/physical gift cards, reloads, redemptions & unredeemed liability' },
      { name: 'Cashback & Wallet Report', desc: 'Automated order cashback credits, manual adjustments, wallet spend & net balances' },
    ],
  },
  {
    id: 'menu',
    title: 'Menu & Kitchen Operations',
    count: 7,
    color: 'teal',
    reports: [
      { name: 'Item-Wise Sales Report', desc: 'Top sellers, units sold, add-on attachment, and item revenue' },
      { name: 'Category-Wise Report', desc: 'Revenue contribution and volume across menu categories' },
      { name: 'Menu Engineering Matrix', desc: 'Profitability vs. popularity quadrant classification (Stars, Plowhorses, Puzzles, Dogs)' },
      { name: 'Food Cost Variance Report', desc: 'Theoretical Recipe BOM cost vs. actual inventory consumption' },
      { name: 'Wastage & Loss Report', desc: 'Kitchen spoilage, burn, expiration, and stock adjustment loss audit' },
      { name: 'Hourly Rush Report', desc: 'Peak service hour distribution for kitchen & front-of-house staffing' },
      { name: 'Kitchen Speed Report', desc: 'KOT prep duration benchmarks from ticket creation to Ready to Serve' },
    ],
  },
  {
    id: 'dining',
    title: 'Dining, Staff & Guests',
    count: 7,
    color: 'blue',
    reports: [
      { name: 'Table Utilization & 7-Day Heatmap', desc: '7-Day × 16-Hour Peak Occupancy Heatmap, Lunch vs. Dinner dwell benchmarks & Party Size duration (1–7+ Pax)' },
      { name: 'Customer Frequency Report', desc: 'Repeat visit cohorts, retention metrics, and lifetime spend' },
      { name: 'Order Type-Wise Report', desc: 'Mix across Dine-In, Takeaway, Delivery, Pickup, and Quick Orders' },
      { name: 'Driver Performance Report', desc: 'Deliveries completed, fulfillment speed, and driver order summaries' },
      { name: 'Reservation Analytics Report', desc: 'Booking conversion, no-shows, party sizes, and peak reservation slots' },
      { name: 'Staff Performance Report', desc: 'Waiter and cashier order throughput and sales attribution' },
      { name: 'Customer Reviews Report', desc: 'Verified guest ratings and feedback breakdown across branches' },
    ],
  },
  {
    id: 'inventory',
    title: 'Inventory & Stock Control',
    count: 3,
    color: 'amber',
    reports: [
      { name: 'Stock Balance Report', desc: 'Real-time on-hand ingredient quantities, units, and valuation' },
      { name: 'Stock Ledger Movement', desc: 'Immutable audit trail of purchases, BOM deductions, transfers & adjustments' },
      { name: 'Low Stock & Reorder Report', desc: 'Ingredients below minimum safety thresholds ready for vendor POs' },
    ],
  },
  {
    id: 'finance',
    title: 'Consolidated Finance',
    count: 1,
    color: 'emerald',
    reports: [
      { name: 'Finance Ledger Report', desc: 'Consolidated cash-flow analytics across income/expense categories and payment methods' },
    ],
  },
  {
    id: 'assets',
    title: 'Fixed Asset Management',
    count: 3,
    color: 'purple',
    reports: [
      { name: 'Asset Valuation Report', desc: 'Purchase cost, depreciation/current value, and branch asset inventory' },
      { name: 'Asset Maintenance Report', desc: 'Scheduled vs. corrective equipment service history and repair spend' },
      { name: 'Asset Transfer Report', desc: 'Cross-branch equipment movement logs and receiving verification' },
    ],
  },
];

export const PLATFORMS_DATA = [
  {
    id: 'super-admin',
    shortName: 'Super Admin Panel',
    name: 'Super Admin Panel',
    badge: 'Multi-Tenant SaaS Core',
    audience: ['SaaS Founders', 'Platform Operators', 'Billing Admins'],
    image: '/images/hero-ecosystem.jpg',
    demoUrl: DEMO_URLS.superAdmin,
    tagline: 'Master Control Center for Multi-Tenant Governance, MRR/ARR Analytics & Billing',
    description:
      'Engineered for SaaS operators running a multi-tenant hospitality platform. Track live MRR, ARR, ARPU, NRR, churn, and cohort retention; inspect 360° tenant profiles with onboarding checklists, SSL health, and 1-click tenant impersonation; configure Razorpay, PayPal, and Stripe; and audit every admin change with Before/After diffs.',
    techStack: [
      'React 18.3',
      'Vite 6',
      'Material-UI v6',
      'Bootstrap 5',
      'Recharts 3',
      'JSPDF + html2canvas',
      'XLSX Export',
      'Firebase FCM Web Push',
    ],
    highlights: [
      'Live SaaS KPIs (MRR, ARR, ARPU, NRR, Churn & Cohort Retention) + Executive PDF Export',
      '360° Tenant Dossier: Onboarding Progress, SSL Health, Live POS Pulse & 1-Click Impersonation',
      'AI Provider Center: Configure Gemini & OpenAI Models, Monthly Query Limits, Token Caps & Usage Logs',
      'Plan Builder w/ Module Gates (AI Copilot, Inventory, Reservations, HRMS, Assets, Marketing) & Add-ons',
      'Multi-Gateway Billing Engine: Razorpay, PayPal & Stripe (Sandbox/Live) + PDF Invoices & Tax Reports',
      'System Audit Logs (Before/After Diffs), 18 Languages (+ RTL) & Multi-Tab Inactivity Auto-Logout',
    ],
    moduleGroups: [
      {
        title: 'Executive SaaS Analytics',
        icon: '📈',
        items: [
          'Live MRR, ARR, ARPU, NRR, Conversion Rate & Churn Rate KPIs',
          'Monthly Revenue & Subscription Area/Bar Charts (Recharts)',
          'Top Owners Leaderboard, Recent Tenants & Cohort Retention Matrix',
          'Fiscal Year Selector + 1-Click Executive Dashboard PDF Export',
        ],
      },
      {
        title: '360° Tenant & User Governance',
        icon: '🏢',
        items: [
          'Business & Multi-Branch Directory with Operational Status & Live POS Pulse',
          'Tenant Lifecycle Stages, Onboarding Checklist & SSL Certificate Health Check',
          '1-Click "Login as Tenant" Impersonation into Owner Workspace',
          'Global Owner, Employee & Customer Directories across all tenants',
        ],
      },
      {
        title: 'Monetization & Gateways',
        icon: '💳',
        items: [
          'Subscription Plans with granular feature & module toggles',
          'Paid Add-ons Builder, Promotional Coupons & Referral Commission Programs',
          'Subscription History, Manual Assignment (AddSubscription) & Downloadable PDF Tax Invoices',
          'Razorpay, PayPal & Stripe Settings with Sandbox/Live Environment Modes',
        ],
      },
      {
        title: 'Platform Governance & Compliance',
        icon: '🛡️',
        items: [
          'Multi-Currency Formatting & Global Tax Configuration + Tabbed System Settings (incl. AiSetting)',
          'AI Provider Settings (Gemini & OpenAI keys, reasoning/chat models, cron hour, query/token guardrails)',
          'Before/After Audit Logs Detail Modal, Help Center Ticketing, Contact Us & Subscriber Email Modals',
          'Firebase Web Push Notification Center, Multi-Tab Inactivity Auto-Logout & 18 Languages + RTL',
        ],
      },
    ],
  },
  {
    id: 'owner-panel',
    shortName: 'Owner & POS Panel',
    name: 'Owner & Manager Panel',
    badge: 'Merchant POS, KDS & ERP',
    audience: ['Restaurant Owners', 'Branch Managers', 'Cashiers', 'Kitchen Staff'],
    image: '/images/features/pos-system.jpg',
    demoUrl: DEMO_URLS.ownerPanel,
    tagline: 'AI Copilot & Insights, Barcode/Scale POS, Label Studio, Stock Counts, 0ms CFD, HRMS & 40 Reports',
    description:
      'The complete operational command center for single venues and multi-branch chains. Features an interactive AI Operations Copilot Drawer, AI Insights Hub (Reorder/Demand/Staffing forecasts & Anomaly alerts with 1-click PO drafts), AI Menu & Campaign Copywriters, high-speed Web POS with AI Upsells, USB/camera barcode & EAN-13 scale scanning, tare-weight selling, Barcode Label Studio (Thermal/ZPL/Bluetooth), split-tender checkout, 0ms BroadcastChannel Public POS/KOT/CFD kiosks, Physical Stock Counts, 2D Floor Plan Designer, Built-In HRMS & Payroll, Loyalty/Memberships/Gift Cards/Cashback, Customer 360° CRM, and 40 built-in reports.',
    techStack: [
      'React 18.3',
      'Vite 6',
      'Material-UI v6',
      'AI Copilot & Insights',
      'USB/Camera Barcode + ZPL',
      'Web Bluetooth ESC/POS',
      'BroadcastChannel CFD',
      'Stripe · Razorpay · PayPal',
    ],
    highlights: [
      'AI Operations Copilot Drawer, AI Insights Hub (1-Click PO Drafts) & AI Menu / Campaign Copywriters',
      'POS Barcodes, EAN-13 Scale Parsing, Tare-Weight Selling, AI Upsell Strip & Label Studio (Thermal/ZPL/BT)',
      'Split-Tender Checkout (Gift Card, Cashback Wallet, Cash, Card, Pay-by-QR) + Station Register Shifts & Z-Reports',
      '3 Zero-Login Public Displays: /Public/POS, /Public/KOT & /Public/CustomerDisplay (0ms Sync)',
      'Physical Inventory Stock Counts (Blind Audits, USB Scan & Variance Approvals) + Recipe BOM Inventory',
      'Built-In HRMS (Shifts, Schedules, POS PIN Time Clock & Payroll), Customer 360° CRM & 40 Reports',
    ],
    moduleGroups: [
      {
        title: 'AI Copilot, Insights Hub & Copywriter',
        icon: '✨',
        items: [
          'AI Operations Copilot Drawer: Branch & fiscal-year-aware conversational Q&A with saved chat sessions',
          'AI Insights Hub: Reorder Forecasts (1-click draft Purchase Orders), Demand Forecasts & Anomaly Alerts',
          'AI Menu Optimization & Staffing Plan insights with severity filtering and status tracking',
          'AI Menu Description Generator (Add/Edit Item) & AI Campaign Copywriter (Promo/SMS/WhatsApp/Email)',
        ],
      },
      {
        title: 'POS, Barcodes, Weight & Split Checkout',
        icon: '🛒',
        items: [
          'USB HID & Camera Barcode Scanning + EAN-13 Scale Parser + Quick-Assign + AI Cart Upsell Pairings',
          'Sold-by-Weight Tare Modal (kg/g/lb) + Split-Tender Checkout (Gift Card, Cashback Wallet & Pay-by-QR)',
          'Station-Scoped Register Shifts (Open Float, Cash In/Out, Blind Close & Z-Reports) + POS PIN Time Clock',
          'Interactive 2D Floor Plan Designer, Branded Table QR Generator, KDS & Zero-Login Public POS/KOT/CFD',
        ],
      },
      {
        title: 'HRMS, Payroll & Customer 360° CRM',
        icon: '👥',
        items: [
          'Shift Templates, Weekly Staff Scheduling, Attendance Timesheets & Shared Terminal PIN Time Clock',
          'Employee Pay Profiles (Hourly/Salaried, Overtime, Tax Deductions) & Automated Payroll Runs',
          'Customer 360° CRM Profile: Multi-Module Timeline, VIP/Dietary Tags, Notes & 1-Click PDF Dossier Export',
          'Granular Manager & HRMS RBAC (including AI & Blind Stock Count permissions) + 40 Built-In Reports',
        ],
      },
      {
        title: 'Stock Counts, Label Studio, Marketing & Assets',
        icon: '📦',
        items: [
          'Physical Stock Count Sessions (Draft → Pending Approval → Completed) w/ USB Scan & Variance Cost Audits',
          'Barcode Label Studio (40×30–100×50mm templates) via Browser Print, ZPL Network Printers & Bluetooth',
          'VIP Memberships, Loyalty Catalog, Signed-QR Gift Cards & Ledger, Cashback Rules/Wallet Ledger & Coupons',
          'Recipe BOM Auto-Deduction, Finance Ledger, AP Aging, Fixed Asset Lifecycle & ESC/POS Print Designer',
        ],
      },
    ],
  },
  {
    id: 'landing-page',
    shortName: 'SaaS Landing Page',
    name: 'SaaS Landing Page & Onboarding',
    badge: 'SaaS Acquisition Engine',
    audience: ['Prospective Restaurant Owners', 'SaaS Marketers', 'SEO Visitors'],
    image: '/images/worldwide-partnership.jpg',
    demoUrl: DEMO_URLS.landingPage,
    tagline: 'Public SaaS Product Showcase, Programmatic SEO Clusters, Pricing & Owner Self-Signup',
    description:
      'Your customer-acquisition storefront for onboarding restaurant owners onto your SaaS. Features deep-dive feature pages, programmatic SEO solution and competitor-alternative clusters, an interactive Food Cost Calculator, dynamic theme branding, blog & roadmap pages, and self-serve Owner Signup/Signin flows.',
    techStack: [
      'React 19.1',
      'Vite 7',
      'Material-UI v7',
      'React Router 7',
      'Sass',
      'Dynamic JSON-LD SEO',
      '18 Languages + RTL',
    ],
    highlights: [
      'Full SaaS Acquisition Site: Home, 40+ Reports, AI Assistant & Copilot, Barcodes/Stock Counts & Pricing',
      'Programmatic SEO Cluster Pages (POS, KDS, KOT, Cloud Kitchen, Inventory & Toast/Square Alternatives)',
      'Interactive Restaurant Food Cost & COGS Margin Calculator Tool',
      'Self-Serve Restaurant Owner Signup & Sign-In Flows Connected to Backend Provisioning',
      'Built-In Blog Engine, Recently Shipped v4.0.8 Showcase & Upcoming Roadmap Pages',
      'Dynamic Theme Branding Synced from SaaS Settings + Browser Auto-Detect 18 Languages (+ RTL)',
    ],
    moduleGroups: [
      {
        title: 'SaaS Acquisition & Conversion Pages',
        icon: '🚀',
        items: [
          'Modular Homepage (Hero, System Ecosystem, 40+ Reports, Order Types, Employee Roles & FAQ)',
          'Feature Deep-Dives (AI Copilot & Insights, Barcodes/Scale/Labels, Stock Counts, Customer 360°, HRMS & Loyalty)',
          'Interactive Subscription Pricing & Plan Comparison Page (/pricing)',
          'Owner Self-Signup (/signup) & Workspace Sign-In (/signin) Flows',
        ],
      },
      {
        title: 'Programmatic SEO & Tools',
        icon: '🔍',
        items: [
          'Dedicated Solution Landing Pages (Restaurant POS, KDS, KOT, Inventory, Cloud Kitchen)',
          'Competitor Alternative Pages (Toast, Square & TouchBistro comparisons)',
          'Interactive Food Cost Percentage & Plate Margin Calculator (/resources/food-cost-percentage-guide)',
          'Automated Sitemap Generator, JSON-LD Schema Markup & Blog Content Engine',
        ],
      },
      {
        title: 'Branding, Support & Localization',
        icon: '🎨',
        items: [
          'Dynamic MUI & CSS Variable Branding loaded from AppSettingsContext',
          'About Us, Contact Us Lead Form, Upcoming Features & Reviews Sections',
          'Privacy Policy, Terms & Conditions, Refund Policy & Data Deletion Policy pages',
          'Full 18-Language Switcher with Automatic RTL Support',
        ],
      },
    ],
  },
  {
    id: 'customer-website',
    shortName: 'Customer Website',
    name: 'Dedicated Restaurant Website',
    badge: 'Tenant Branded Storefront',
    audience: ['Online Diners', 'Table Booking Guests', 'Dine-In QR Patrons'],
    image: '/images/posts/Post_06_Direct_Ordering_Zero_Commission.jpg',
    demoUrl: DEMO_URLS.restaurantWebsite,
    tagline: 'AI Smart Search Storefront with QR Ordering, Weight Items, Bill Pay, Loyalty & Floor-Plan Bookings',
    description:
      'A standalone, zero-commission public website automatically provisioned for each restaurant tenant on a custom domain or subdomain. Guests use natural-language AI Smart Dish Search and AI Cart Recommendations, browse menu showcases, order sold-by-weight items, scan table QR codes in-browser, redeem Coupons, Loyalty Rewards, Membership Perks, Gift Cards & Cashback Wallets, settle active dine-in bills (OrderPayBillModal), book tables on a visual floor plan, and download PDF invoices.',
    techStack: [
      'React 19.3',
      'Vite 8',
      'Material-UI v9',
      'AI Smart Search + Pairings',
      'jsQR In-Browser Scanner',
      'Stripe · Razorpay · PayPal',
      'DOMPurify + JSPDF + FCM',
    ],
    highlights: [
      'Dedicated Subdomain / Custom Domain Website per Tenant with Maintenance Mode & ErrorBoundary Guard',
      'AI Smart Dish Search ("veg starters under 250") & AI Cart Recommendations ("Pairs Great With")',
      'Dynamic Menu Showcases, Sold-by-Weight Items, Coupons, Offers & Verified Customer Reviews',
      'Dedicated Cashback Wallet Page, Signed-QR Gift Cards, VIP Memberships & Loyalty Rewards',
      'In-Browser QR Code Scanner (jsQR), Seated "Call Waiter" (60s Cooldown) & Post-Order Bill Pay Modal',
      'Visual Floor-Plan Table Reservations w/ Deposits, Online Gateways, Notification Center & PDF Invoices',
    ],
    moduleGroups: [
      {
        title: 'AI Discovery, Branded Storefront & Showcases',
        icon: '🌐',
        items: [
          'Conversational AI Smart Dish Search on MenuPage + AI Cart Recommendations ("Pairs Great With")',
          'Dynamic Hero Banners, Value Pillars, Curated Menu Showcases & Verified Reviews',
          'Multi-Branch Switcher with Timezone-Aware Operating Hours & Scheduled Breaks',
          'Full Menu Page with Dietary Filters, Weight Selector (kg/g/lb), Add-ons & Time-Gated Deals',
        ],
      },
      {
        title: 'Loyalty, Memberships, Gift Cards & Cashback',
        icon: '🎁',
        items: [
          'VIP Membership Plans, Membership History & Downloadable PDF Membership Invoices',
          'Dedicated Gift Cards Page (Purchase & Signed QR) + Dedicated Cashback Wallet Page & Ledger',
          'Loyalty Rewards Page & In-Cart Reward Redemption + CouponBox & Available Coupons Modal',
          'Shared Billing Calculator Core + Post-Order Bill Settlement (OrderPayBillModal)',
        ],
      },
      {
        title: 'QR Ordering, Floor-Plan Bookings & Gateways',
        icon: '📱',
        items: [
          'In-Browser Camera QR Scanner (jsQR) + Seated "Call Waiter" & Add-More-Items Flow',
          'Visual Floor-Plan Table Picker for Online Reservations with Deposit Checkout',
          'Stripe, Razorpay & PayPal Checkout + Saved Addresses & Phone OTP Sign-In',
          'Live Order Status History, Dedicated Notifications Page, PDF Invoices & Web Push Alerts',
        ],
      },
    ],
  },
  {
    id: 'customer-app',
    shortName: 'Customer Mobile App',
    name: 'User App (Customer Mobile App v4.0.8)',
    badge: 'iOS & Android Diner App · v4.0.8',
    audience: ['Mobile Diners', 'Takeout Regulars', 'Delivery Customers', 'VIP Members'],
    image: '/images/features/qr-ordering.jpg',
    demoUrl: DEMO_URLS.userApp,
    tagline: 'Native App with AI Smart Search, AI Cart Pairings, QR/Weight Ordering, Wallets & Bill Pay',
    description:
      'Cross-platform React Native & Expo mobile application (v4.0.8) built for restaurant guests. Diners search dishes naturally via AiSmartSearchBox, add AI Cart Recommendations, scan table QR codes, order sold-by-weight items, redeem Coupons, Membership Perks, Loyalty Rewards, Signed-QR Gift Cards & Cashback Wallets, settle active dine-in bills (OrderPayBillModal), reserve tables on a visual floor plan, and track 5-stage live orders.',
    techStack: [
      'React Native 0.88.2',
      'Expo SDK 58 (v4.0.8)',
      'React 19.3',
      'AI Smart Search & Pairings',
      'Expo Camera QR + SecureStore',
      'Stripe · Razorpay · PayPal',
      'Expo Print & Notifications',
    ],
    highlights: [
      'AI Smart Dish Search (AiSmartSearchBox) & AI Cart Recommendations (AiCartRecommendations)',
      'Multi-Restaurant & Branch Discovery + Native Camera Table QR Scanner (expo-camera)',
      'Menu Showcases, Combos/Unlimited Deals & WeightSelector Ordering (kg/g/lb)',
      'Digital Membership Cards, Loyalty Rewards Wallet, Cashback Wallet Ledger & Signed Gift Card QR',
      'Post-Order Bill Settlement (OrderPayBillModal) + Visual Floor-Plan Reservations w/ Deposits',
      'Shared Billing Core, Expo SecureStore Token Security, PDF Invoices, Expo Push & 18 Languages (+ RTL)',
    ],
    moduleGroups: [
      {
        title: 'AI Discovery, QR & Weight Menu Experience',
        icon: '🍽️',
        items: [
          'AiSmartSearchBox for conversational natural-language dish discovery & dietary/price queries',
          'Restaurant & Branch Selector with Operating Hours & After-Hours Validation',
          'High-Speed Camera Table QR Scanner + WeightSelector + Combos & Unlimited Meals',
          'HomeMenuShowcase, Promotional Banners, Category Grids & Item Add-on Sheets',
        ],
      },
      {
        title: 'AI Cart Pairings, Memberships, Gift Cards & Wallets',
        icon: '🎁',
        items: [
          'AiCartRecommendations ("Pairs Great With") + Shared Cart Billing & Tax Calculator Core',
          'MyMemberships, Digital Membership Card QR Pass & Shareable Membership PDF Invoices',
          'Buy Gift Cards, Gift Card Detail QR Pass (Signed Token) & Cashback Wallet Details Screen',
          'Stripe, Razorpay & PayPal Checkout + Post-Order Bill Pay (OrderPayBillModal)',
        ],
      },
      {
        title: 'Waiter Call, Floor-Plan Bookings & Tracking',
        icon: '📲',
        items: [
          'Seated Call Waiter Modal & Add More Items + Visual FloorPlanPickerRN Table Booking',
          '5-Stage Real-Time Order Tracker (Placed → Kitchen → Ready → On The Way → Delivered)',
          'Post-Dining Star Reviews + Native HTML/PDF Invoice Print & Share (expo-print)',
          'Dedicated Notifications Screen, Expo SecureStore, Shimmer Skeletons & 18 Languages',
        ],
      },
    ],
  },
  {
    id: 'employee-app',
    shortName: 'Employee Crew App',
    name: 'Employee App (6-in-1 Crew App v4.0.8)',
    badge: '6-Role Adaptive Staff App · v4.0.8',
    audience: ['Waiters', 'Cashiers', 'Head Chefs', 'Chefs', 'Hosts', 'Delivery Drivers'],
    image: '/images/features/waiter-mobile-pos.jpg',
    demoUrl: DEMO_URLS.employeeApp,
    tagline: '6-Role Mobile POS with AI Upsells, Offline Stock Counts, Barcode/Scale Scan & HRMS',
    description:
      'A single React Native & Expo application (v4.0.8) adapting across 6 staff roles—Waiter, Cashier, Head Chef, Chef, Host, and Delivery Driver—complete with zero-latency AI Upsell Strip pairings in Waiter & Cashier carts, mobile Camera Barcode & EAN-13 Scale scanning, Weight Entry, Offline-Capable Physical Stock Counts (StockCountListScreen & StockCountScanScreen), Cashier Register Shifts & Z-Reports, Pay-by-QR links, Split Gift Card/Cashback Wallet checkout, Customer 360° Guest Insights, Host Floor-Plan Reservations, and built-in HRMS Time Clock, Schedule & Payslips.',
    techStack: [
      'React Native 0.88.2',
      'Expo SDK 58 (v4.0.8)',
      'React 19.3',
      'AI Upsell Strip + Shared Billing',
      'Gifted Charts',
      'Expo Camera · SecureStore · Push',
      'Offline Stock Queue + NetInfo',
    ],
    highlights: [
      '6 Adaptive Workspaces (v4.0.8): Waiter, Cashier, Head Chef, Chef, Host & Delivery Driver',
      'AI Upsell Strip (AiUpsellStrip): Real-time "Frequently Paired" suggestions in Waiter & Cashier carts',
      'Mobile Physical Stock Counts: Camera Barcode Scanner (EAN/UPC/Code128/QR) w/ Offline Queue Sync',
      'Cashier Mode: BarcodeQuickScanBar, Weight Entry, Shift Z-Reports, Pay-by-QR & Gift Card/Wallet Tender',
      'Built-In HRMS Self-Service: Time Clock Attendance, My Schedule & Shift Requests, and My Payslips',
      'Waiter Guest Insight Strip, Host Floor-Plan Reservations, Head Chef Kitchen Board & 18 Languages (+ RTL)',
    ],
    moduleGroups: [
      {
        title: 'Front-of-House: Waiter & Host',
        icon: '🛎️',
        items: [
          'Waiter: Tableside Menu, AI Upsell Strip, Weight Items, QR Scan & GuestInsightStrip (Customer 360°)',
          'Waiter: Live Call Alert Banner (Push + 15s sync) with 1-Tap "On My Way" Response',
          'Host: Create & Manage Reservations with Visual FloorPlanPickerRN & Deposit Tracking',
          'Branch Operating Hours Banner enforcing valid order windows on mobile',
        ],
      },
      {
        title: 'Cashier Mobile POS, AI Upsells & Pay-by-QR',
        icon: '💵',
        items: [
          'Camera Barcode Scanner & BarcodeQuickScanBar (EAN-13 Scale Parsing + Sold-by-Weight Entry)',
          'AI Upsell Strip + Shared Cart Billing Calculator Core + Gift Card/Cashback/Coupon/Loyalty Split',
          'POS Station Shift Bar: Open Float, Cash In/Out, Drawer Summary, Blind Close & Z-Report Modal',
          'Generate instant Pay-by-QR Payment Links (Stripe/Razorpay/PayPal) across terminals',
        ],
      },
      {
        title: 'Inventory Stock Counts, Kitchen & HRMS',
        icon: '🔥',
        items: [
          'Physical Stock Counts (StockCountList & StockCountScan) w/ Camera Scanning & Offline Queue Sync',
          'Head Chef & Chef: Gifted Charts Analytics, Kitchen Command Board, Chef Roster & KOT Pipeline',
          'Employee HRMS: Time Clock Screen, My Schedule & My Payslips across all 6 staff roles',
          'Delivery Driver Dispatch, Expo SecureStore, Push Notifications & 18-Language Support (+ RTL)',
        ],
      },
    ],
  },
  {
    id: 'backend-server',
    shortName: 'Backend & Cloud Engine',
    name: 'Core Backend API & Cloud Services',
    badge: 'Multi-Tenant Node.js Core',
    audience: ['DevOps Engineers', 'Solution Architects', 'Agency Developers'],
    image: '/images/features/inventory-management.jpg',
    demoUrl: null,
    tagline: '4-Tier MongoDB, AI Intelligence Engine (Gemini/OpenAI), AWS Route53/S3/SNS/Lambda & Lease-Locked Crons',
    description:
      'The high-throughput Node.js & Express backend powering every web and mobile client. Features dynamic per-tenant MongoDB isolation, an AI Intelligence & Operations Copilot Engine (supporting Google Gemini & OpenAI with encrypted keys, per-owner monthly query & token caps, nightly forecast generation, conversational branch tools, item pairing upsells, and smart dish search), subscription module gate middleware, automated AWS Route 53 DNS provisioning, S3/SNS/Lambda SESv2, 30+ FCM/Expo push triggers, Meta WhatsApp Cloud API v21.0, Stripe/Razorpay/PayPal services, Physical Stock Count & offline scan sync APIs, HRMS/Payroll, Loyalty/Membership/Signed-QR Gift Card/Cashback engines, Recipe BOM deduction, and KOT station splitting.',
    techStack: [
      'Node.js + Express 4.22',
      'MongoDB + Mongoose 8.19',
      'Gemini & OpenAI AI Engine',
      'AWS Route 53 + S3 + SNS',
      'AWS Lambda + SESv2',
      'Firebase Admin FCM + Expo',
      'Meta WhatsApp API v21.0',
      'Stripe · Razorpay · PayPal',
    ],
    highlights: [
      '4-Tier MongoDB Architecture: Admin DB, Employee DB, Customer DB + Dynamic Per-Tenant DBs',
      'AI Intelligence Core: Gemini & OpenAI Copilot, Nightly Forecast Cron, Quota Guardrails & Smart Search',
      'Modular Routers + Module Subscription Middleware, Customer & Employee Session Middleware',
      'AWS Cloud Automation: Route 53 Auto-DNS (Tenants & Websites), S3 Media, SNS SMS OTP & Lambda SESv2',
      'Operational & Growth Engines: Stock Counts/Offline Sync, Recipe BOM, KOT Router, HRMS/Payroll, Signed-QR Gift Cards & Cashback',
      'Production Ready: JWT + Cookie/Bearer Auth, Audit Logger, Lease-Locked Crons, 15+ Seeders & PM2 / Beanstalk',
    ],
    moduleGroups: [
      {
        title: 'Multi-Tenant DB, Security & API Architecture',
        icon: '🗄️',
        items: [
          'Isolated MongoDB connections: Admin DB, Employee DB, Customer DB & dynamic per-tenant databases',
          'Modular MVC routers partitioned across Admin, Owner, AI, HRMS, Stock Counts, Marketing, 6 Staff Roles & Guests',
          'Module Subscription Gate Middleware, Customer/Employee Session Middleware & encrypted API/gateway secrets',
          '15+ CLI Database Seeders & Lease-Locked Cron Services (AI Forecasts, Attendance, Rewards, Memberships, Gift Cards, Cashback, Deposits)',
        ],
      },
      {
        title: 'AI Intelligence & Copilot Services',
        icon: '✨',
        items: [
          'Multi-Provider AI Client (Google Gemini & OpenAI) with Admin-configurable models, temperature & key encryption',
          'Tenant AI Tools & Copilot Chat Sessions scoped by branch, fiscal year & RBAC permissions',
          'Per-owner monthly query limits, daily token caps & immutable AI Usage Log auditing',
          'Nightly AI Insights & Item Pairing generator powering POS Upsells, Copywriters & Diner Smart Search',
        ],
      },
      {
        title: 'AWS, Push, WhatsApp & Payment Gateways',
        icon: '☁️',
        items: [
          'AWS Route 53 Auto-DNS, S3 Media Storage, SNS SMS OTP & Lambda SESv2 Transactional Emails',
          'Meta WhatsApp Cloud API v21.0 + 30+ Firebase FCM & Expo Push triggers across web and mobile roles',
          'Unified Payment Gateway Service (Stripe, Razorpay & PayPal) for SaaS billing, Orders, Post-Order Bill Pay, Deposits & Pay-by-QR',
          'In-app persistent notification history with read/unread state & deep-link routing',
        ],
      },
      {
        title: 'Hospitality, Stock Count, HRMS & Growth Engines',
        icon: '⚙️',
        items: [
          'Automated Recipe BOM Deduction + Physical Stock Count Sessions & Offline Mobile Scan Sync Controller',
          'KOT Station Router splitting Combo & Unlimited Meal sub-items across Kitchen & Bar',
          'HRMS Attendance/Payroll Calculator, Customer 360° Aggregator & Modular Order Settlement / Billing Engine',
          'Loyalty, VIP Membership, HMAC-Signed QR Gift Card, Cashback Wallet & Immutable Admin Audit Logger',
        ],
      },
    ],
  },
];

export const PLATFORM_INTERACTIONS_FLOW = [
  {
    step: '01',
    platformTag: 'Customer Website • Customer App • Waiter App',
    title: 'Omnichannel Order, QR Scan & Waiter Call Capture',
    subtitle: 'Branded Storefront, Camera/Browser QR & Tableside Mobile POS',
    image: '/images/order-types/dine-in.jpg',
    workflowTag: 'Website · Customer App · Crew App',
    description:
      'Diners use natural-language AI Smart Dish Search and AI Cart Recommendations, scan per-table QR codes in the native app or browser, order sold-by-weight items, redeem Coupons, Loyalty Rewards, Membership Perks, Gift Cards & Cashback Wallets, book tables on a visual floor plan with deposits, settle open dine-in bills (OrderPayBillModal), or tap "Call Waiter"—while waiters see Customer 360° Guest Insights and AI Upsells on mobile.',
    points: [
      'Custom-domain Dedicated Website & iOS/Android App (v4.0.8) feature AI Smart Search & Cart Pairings',
      'Per-table QR codes auto-bind orders to the exact table and unlock seated "Call Waiter" & post-order Bill Pay',
      'Guests book via 2D Floor Plan Picker with deposits & pay via Stripe, Razorpay, PayPal, Signed-QR Gift Card or Cashback Wallet',
      'Waiters receive instant Expo Push, GuestInsightStrip Customer 360° summaries, AI Upsells & "On My Way" banners',
    ],
  },
  {
    step: '02',
    platformTag: 'Core Backend API & Cloud Services',
    title: 'Multi-Tenant Validation, Module Gates & Route 53 Cloud Engine',
    subtitle: '4-Tier MongoDB Isolation, Signed QR Tokens & Billing Settlement',
    image: '/images/features/asset-management.jpg',
    workflowTag: 'Core Backend API · Module Gates · AWS Cloud',
    description:
      'Every request routes through module subscription gates and security middleware directly to the tenant’s isolated MongoDB database. The server recalculates taxes, discounts, and order settlements, verifies HMAC-signed gift card QR tokens, enforces branch hours, and auto-provisions Route 53 subdomains.',
    points: [
      'Isolated per-tenant databases + Module Subscription Gate & Customer Session Middleware',
      'Server-side Order Settlement, Billing Recalculator & Deal Availability Validator protect pricing integrity',
      'AWS Route 53 auto-provisions custom tenant & restaurant website CNAME records',
      'AWS S3, SNS SMS OTP & Lambda SESv2 handle media, auth & transactional email',
    ],
  },
  {
    step: '03',
    platformTag: 'KOT Station Router & Head Chef / Chef App',
    title: 'Intelligent KOT Station & Deal Sub-Item Splitting',
    subtitle: 'Department Routing Across Kitchen, Grill, Bar & Public KDS',
    image: '/images/posts/Post_04_Live_Order_Tracking_Kitchen_KDS.jpg',
    workflowTag: 'KOT Station Router · Public KDS · Chef Apps',
    description:
      'Menu items—and individual items inside Combos & Unlimited Meals—are automatically split by department and routed to assigned KOT stations. Tickets appear on Zero-Login Public KDS boards, Owner Web KDS, and Head Chef/Chef mobile queues with audible chimes and elapsed timers.',
    points: [
      'Combo & Unlimited Meal sub-items split automatically between Kitchen & Bar stations without double-counting price',
      'Zero-Login Public KDS boards auto-refresh every 10s with urgency timers & Recall/Cancelled history',
      'Head Chefs assign tickets to line Chefs on mobile via instant Expo Push notifications',
      'Price-free thermal KOT slips protect kitchen financial confidentiality',
    ],
  },
  {
    step: '04',
    platformTag: 'Owner Web POS & Customer Facing Display (CFD)',
    title: 'AI Upsells, Barcode/Scale POS, 0ms CFD & Label Studio',
    subtitle: 'AI Pairings, USB/Camera Scan, Tare Weight, Pay-by-QR & ZPL/Bluetooth Labels',
    image: '/images/order-types/quick-order.jpg',
    workflowTag: 'AI Upsells · Barcode & Scale POS · CFD · ZPL Labels',
    description:
      'Cashiers scan primary/pack or EAN-13 scale barcodes via USB or camera, weigh items with tare deduction (kg/g/lb), tap zero-latency AI Upsell Strip pairings, and split tender across Gift Cards, Cashback Wallets, and Pay-by-QR links while the Customer Facing Display syncs in 0ms via BroadcastChannel—and print ESC/POS receipts or thermal/ZPL/Bluetooth barcode labels.',
    points: [
      'USB HID & Camera Barcode Scanning + EAN-13 Scale Parser + Zero-Latency AI Cart Upsell Strip',
      'Split-Tender Checkout (Gift Card, Cashback Wallet, Cash, Card, Pay-by-QR) + 0ms BroadcastChannel CFD',
      'Barcode Label Studio (40×30–100×50mm) for Browser Thermal, ZPL Network Printers & Bluetooth + ESC/POS Print Designer',
      'Unified Cashier Register Shift & PIN Time Clock tracking across Owner Web POS & Employee Crew App (v4.0.8)',
    ],
  },
  {
    step: '05',
    platformTag: 'AI Insights, Stock Counts, Recipe BOM & HRMS',
    title: 'AI Reorder/Demand Copilot, Stock Counts, BOM & HRMS Payroll',
    subtitle: '1-Click AI Purchase Orders, Offline Stock Audits & Timesheets',
    image: '/images/features/inventory-management.jpg',
    workflowTag: 'AI Insights & Copilot · Stock Counts · BOM · HRMS',
    description:
      'Orders trigger automated Recipe BOM ingredient depletion, while the AI Insights Hub surfaces Reorder Forecasts (with 1-click draft Purchase Orders), Demand Forecasts, Staffing Plans, and Anomaly Alerts alongside conversational AI Copilot Q&A, offline-capable Physical Stock Counts, HRMS Payroll, Finance, and Fixed Assets.',
    points: [
      'AI Insights Hub & Copilot Drawer: Reorder Forecasts -> 1-Click PO Drafts, Demand & Anomaly Alerts',
      'Physical Stock Count sessions with blind-count permissions, variance cost audits & offline mobile camera sync',
      'Exact gram/milliliter/unit Recipe BOM depletion + Built-In HRMS Time Clock, Schedules & Automated Payroll',
      'Inter-branch Stock Transfers, Vendor POs, Finance Ledger, AP Aging & Fixed Asset Maintenance/Transfers',
    ],
  },
  {
    step: '06',
    platformTag: 'Delivery, WhatsApp Cloud API, 40 Reports & Super Admin',
    title: 'Doorstep Delivery, WhatsApp Receipts, 40 Reports & SaaS MRR',
    subtitle: 'Closed-Loop Fulfillment, 40 Analytics Reports & Multi-Tenant Governance',
    image: '/images/posts/Post_08_Automated_Z_Report_Cash_Close.jpg',
    workflowTag: 'WhatsApp Cloud API v21 · 40 Reports · SuperAdmin',
    description:
      'Delivery Drivers complete assigned orders in the Crew App, triggering Meta WhatsApp Cloud API completion/delivery messages with digital receipt links and FCM/Expo customer push alerts. Cashiers close shifts with Z-Reports across 40 Owner Reports (including Loyalty, Gift Card, Cashback & 7-Day Table Heatmaps) while SaaS operators track live MRR, churn, and audit diffs in Super Admin.',
    points: [
      'Automated Meta WhatsApp Cloud API v21.0 receipts & status updates + 30+ FCM/Expo Push triggers',
      'Shift Close Cash Reconciliation & Z-Report generation on both Web POS & Cashier Mobile App',
      '40 Built-In Owner Reports covering Sales, Marketing/Loyalty/Gift Cards, Menu, Dining, Inventory, Finance & Assets',
      'Super Admin tracks platform-wide MRR/ARR/NRR, subscription add-ons, tax reports & Before/After audit diffs',
    ],
  },
];

export const BACKEND_INTEGRATIONS = [
  {
    category: 'Database & Isolation',
    title: '4-Tier MongoDB Architecture',
    badge: 'Mongoose 8.19',
    details: 'Separate connections for Admin, Employee, and Customer databases alongside dynamic per-tenant database isolation.',
  },
  {
    category: 'Automated DNS',
    title: 'AWS Route 53 Provisioning',
    badge: 'AWS SDK v3',
    details: 'Programmatic CNAME UPSERT/DELETE automation for tenant portals and dedicated customer restaurant websites.',
  },
  {
    category: 'Messaging & Push',
    title: 'Meta WhatsApp + FCM + Expo Push',
    badge: 'Cloud API v21.0',
    details: '30+ push notification handlers for web & mobile roles plus automated WhatsApp order completion, delivery, cancellation & subscription alerts.',
  },
  {
    category: 'Auth, Media & Email',
    title: 'AWS S3, SNS & Lambda SESv2',
    badge: 'Serverless AWS',
    details: 'Scalable S3 cloud media uploads, SNS SMS OTP authentication, and serverless AWS Lambda functions dispatching branded SESv2 transactional emails.',
  },
  {
    category: 'Billing & Gateways',
    title: 'Razorpay, Stripe & PayPal',
    badge: 'SaaS + Merchant + QR',
    details: 'Encrypted gateway credentials (Sandbox/Live) powering both Super Admin SaaS billing and Merchant checkout, reservation deposits, gift cards & Pay-by-QR links.',
  },
  {
    category: 'AI & Predictive Engine',
    title: 'Gemini & OpenAI Multi-Provider Core',
    badge: 'AI Copilot + Quotas',
    details: 'Encrypted Gemini/OpenAI keys, per-owner monthly query & daily token caps, nightly forecast cron, conversational branch tools, POS upsells & diner smart search.',
  },
  {
    category: 'Operations & Cron Engines',
    title: 'PM2, Lease-Locked Crons & Seeders',
    badge: 'Production Ops',
    details: 'Includes PM2/Elastic Beanstalk configs, Audit Logger, Cron Lease Locks (cronLeaseLock) across 8 automated Cron Services (AI Forecasts, HRMS, Rewards, Memberships, Gift Cards, Cashback, Deposits) & 15+ modular seeders.',
  },
];

export const WHITE_LABEL_FAQS = [
  {
    question: 'What platforms and source code are included in the White-Label License?',
    answer:
      'You receive 100% unencrypted source code for all 7 platforms: 1) Super Admin Panel (in React 18 & Vite with AI Provider & Quota Settings); 2) Owner & Manager Panel (featuring AI Operations Copilot Drawer, AI Insights Hub w/ 1-click PO drafts, AI Menu & Campaign Copywriter, Barcode/Scale & Tare-Weight Web POS w/ AI Upsells, Barcode Label Studio, Physical Stock Counts, Cashier Shifts, Pay-by-QR links, Zero-Login Public POS/KOT/Customer Displays, 2D Floor Plan Designer, Built-In HRMS & Payroll, Loyalty, VIP Memberships, Signed-QR Gift Cards, Cashback Wallets, Customer 360° CRM, Recipe BOM, Finance, Fixed Assets & 40 Reports); 3) SaaS Landing Page (with SEO clusters, Food Cost Calculator & Owner Onboarding); 4) Dedicated Restaurant Website (with AI Smart Search & Cart Pairings, browser QR scanner, Call Waiter, OrderPayBillModal, Cashback Wallet & Floor-Plan bookings); 5) Customer Mobile App v4.0.8 (in React Native & Expo 58 with AI Smart Search & Cart Recommendations); 6) 6-in-1 Employee Crew App v4.0.8 (adapting across Waiter, Cashier, Head Chef, Chef, Host & Delivery Driver with AI Upsell Strip, Offline Stock Count scanning, Barcode/Weight POS & HRMS); and 7) Core Backend & Cloud Engine (in Node.js & Express with 4-tier MongoDB isolation, Gemini/OpenAI AI Engine, Module Gates, Lease-Locked Crons, AWS Route 53/S3/SNS/Lambda, FCM/Expo Push, Stripe/Razorpay/PayPal & Meta WhatsApp Cloud API).'
  },
  {
    question: 'Can I rebrand the software 100% with zero attribution to SavoryOps?',
    answer:
      'Yes, absolutely. The white-label commercial license grants you full legal rights to remove all logos, watermarks, brand names, and copyright notices. You can replace them with your own corporate brand name, logos, custom hex color palette, custom domain names (e.g. pos.yourbrand.com), and custom AWS Route 53/SES email & subdomain rules. There will be zero trace of SavoryOps anywhere in the customer-facing or merchant-facing interfaces.'
  },
  {
    question: 'Are there any recurring royalties or per-transaction fees?',
    answer:
      'None whatsoever. You pay a one-time perpetual white-label license investment. We charge $0 monthly developer royalties and $0 per-order or per-transaction fees. 100% of the subscription fees and processing revenue you charge your restaurant clients goes directly into your corporate bank accounts.'
  },
  {
    question: 'Can I publish the mobile apps on my own Google Play & Apple App Store accounts?',
    answer:
      'Yes. Because we provide uncompiled React Native + Expo source code for both the Customer Mobile App and Employee Crew App, you can build and publish both apps under your own Apple Developer and Google Play Console accounts with custom package IDs, icons, splash screens, and Firebase/Expo push credentials.'
  },
  {
    question: 'How do thermal receipt, kitchen KOT printing, Barcode Label Studio & Customer Display (CFD) sync work?',
    answer:
      'SavoryOps Owner Web and Public KDS/POS portals include a Web Bluetooth thermal printing engine supporting standard 58mm/80mm ESC/POS printers (Epson, Star, TVS, Xprinter) and mini Cat thermal printers, paired with a per-branch Custom Print Designer for price-free KOTs and branded receipts. For retail and prep labeling, the built-in Barcode Label Studio prints 40×30mm, 50×25mm, 58×40mm, and 100×50mm labels via Browser Print, ZPL Network Printers, or Bluetooth. For dual-screen counters, the Public Customer Facing Display syncs in 0ms locally via BroadcastChannel with automatic backend HTTP sync fallback.'
  },
  {
    question: 'How do the automated Recipe BOM inventory, Physical Stock Counts, Finance & Fixed Assets modules work?',
    answer:
      'Whenever an order is placed via Web POS, Customer Website, Customer App, or Waiter App, the automated BOM deduction engine deducts exact raw ingredient quantities (including add-on recipes and UOM conversions) from branch stock and records entries in the Stock Ledger while firing low-stock alerts. Teams also run blind or standard Physical Stock Count sessions via USB scanners or the Employee App camera scanner with offline queue sync for walk-in coolers, plus Built-In HRMS (Shift Templates, Schedules, PIN Time Clock & Payroll), Customer 360° CRM profiles, VIP Memberships, Loyalty, Signed-QR Gift Cards, Cashback Wallets, Purchase Orders, Stock Transfers, Wastage Audits, Finance Ledger, Fixed Assets, and 40 built-in reports.'
  },
  {
    question: 'How does multi-tenant database isolation & AWS Route 53 automation work?',
    answer:
      'The backend separates data across 4 database tiers: Admin DB, Employee DB, Customer DB, and dynamic per-tenant MongoDB databases. Built-in AWS Route 53 automation automatically upserts CNAME records for new tenant portals and dedicated restaurant websites, while AWS S3 handles media, AWS SNS sends SMS OTPs, and AWS Lambda + SESv2 delivers transactional emails.'
  },
  {
    question: 'What languages and staff roles are supported out of the box?',
    answer:
      'All 6 UI applications ship with 18 built-in languages—including automatic Right-to-Left (RTL) layout rendering for Arabic and Farsi—plus English, Spanish, French, German, Italian, Portuguese, Portuguese (Brazil), Dutch, Greek, Polish, Romanian, Russian, Turkish, Estonian, and Chinese (Simplified & Traditional). On the staff side, the Employee App adapts across 6 distinct roles (Waiter, Cashier with full Shift/Z-Report controls, Head Chef, Chef, Host, Delivery Driver) alongside granular Manager RBAC in the Owner Portal.'
  },
  {
    question: 'What are the recommended server requirements for hosting?',
    answer:
      'Because of our lightweight Node.js Express and MongoDB architecture, a starter deployment runs comfortably on a Cloud VPS (2–4 vCPUs, 4–8 GB RAM) with PM2 or AWS Elastic Beanstalk deployment support. For high-scale deployments, scale horizontally with PM2 cluster mode, CloudFront + S3 static hosting for the Vite frontends, and MongoDB Atlas.'
  },
  {
    question: 'Do you provide cloud deployment, ongoing support & custom code development?',
    answer:
      'Yes! Under our "Source Code + Turnkey Cloud Setup" plan, our engineers deploy all backend and frontend platforms directly on your cloud (AWS, GCP, DigitalOcean, or VPS), configure Route 53/DNS, SSL, Razorpay/Stripe/PayPal gateways, Meta WhatsApp Cloud API, and Firebase/Expo push, plus deliver 30 days of DevOps support. We are also available for bespoke code customization—regional fiscalization (ZATCA, DIAN, GST), custom payment gateways, hardware drivers, or specialized workflows.'
  },
  {
    question: 'How does the built-in AI Assistant, Operations Copilot & Smart Search work?',
    answer:
      'Super Admins configure Google Gemini or OpenAI credentials, model tiers, monthly query limits, and daily token caps inside System Settings. Owners get an interactive branch- and fiscal-year-aware AI Copilot Drawer, an AI Insights Hub (Reorder Forecasts with 1-click PO drafts, Demand Forecasts, Anomaly Alerts, Menu Optimization & Staffing Plans), and AI Menu/Campaign Copywriters. Staff see zero-latency AI Upsell Pairings in Owner POS and Employee App v4.0.8, while diners get conversational AI Smart Dish Search and AI Cart Recommendations on Dedicated Websites and Customer App v4.0.8.'
  },
  {
    question: 'How do the Push notifications and Meta WhatsApp notifications work?',
    answer:
      'The Core Backend integrates Meta WhatsApp Cloud API v21.0 for automated customer order completed/delivered/cancelled alerts with digital receipt links and owner subscription notifications, alongside 30+ Firebase Admin FCM & Expo Push triggers routing real-time alerts to Customers, Waiters (table call alerts), Chefs/Head Chefs, Cashiers, Hosts, Delivery Drivers, Owners, and Super Admins.'
  }
];
