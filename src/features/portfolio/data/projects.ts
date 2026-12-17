import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "stylix",
    title: "Stylix",
    subtitle:
      "Multi-role salon & barber slot booking mobile platform with 30%/70% PhonePe split checkout and withdrawal reconciliation.",
    role: "Full Stack & Mobile Engineer",
    period: {
      start: "12.2025",
    },
    skills: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Express",
      "DynamoDB",
      "AWS S3",
      "PhonePe",
      "Tailwind CSS",
      "Multi-tenant Dashboard",
    ],
    description: `A multi-role mobile barber & salon booking ecosystem connecting customers, barbers, shop owners, and platform admins.
- Built cross-platform React Native (Expo SDK 54 + Expo Router + NativeWind) mobile apps for Customers, Barbers, Shop Owners, and Super Admins.
- Implemented live 30-day per-barber slot generation, no-show protection via PhonePe 30% upfront advance checkout (70% balance settled post-cut), and 1-tap rescheduling.
- Engineered the Node.js/Express backend with AWS DynamoDB tables & transactions, S3 media uploads, Expo push notifications, and paise-level PhonePe payout reconciliation.
`,
    summary: `Stylix (Styliix) is an end-to-end salon and barber chair-booking platform built to eliminate walk-in queue waiting for customers while protecting barbers and salon owners against last-minute no-shows.

The platform ships four distinct role workspaces inside a single cross-platform React Native & Expo codebase—Customer App, Barber Workspace, Owner Executive Studio, and Super Admin Console—backed by a Node.js/Express API powered by AWS DynamoDB, S3, Expo Push Notifications, and PhonePe payments.`,
    highlights: [
      "Four dedicated role-based experiences: Customer discovery & booking, Barber daily queue & earnings, Owner shop & staff studio, and Super Admin KYC & payout governance.",
      "Live on-the-fly 30-day slot availability per barber with double-booking prevention and 1-tap appointment rescheduling.",
      "PhonePe instant checkout with a transparent 30% advance + ₹9 platform fee split, allowing customers to settle the remaining 70% via Cash or online UPI after service.",
      "Automated DynamoDB transactions across users, shops, barbers, and notifications, plus cron-driven reminders and paise-level UTR withdrawal reconciliation.",
    ],
    architecture: [
      {
        title: "Cross-Platform Mobile App",
        detail:
          "Built with React Native 0.81, Expo SDK 54, Expo Router file-based navigation, NativeWind (Tailwind CSS), Reanimated, Maps, and Secure Store.",
      },
      {
        title: "AWS DynamoDB & S3 Backend",
        detail:
          "Node.js + Express REST API using @aws-sdk/client-dynamodb transactions for consistent staff/booking updates, S3 + Sharp for shop/avatar media, and Helmet + rate limiting.",
      },
      {
        title: "PhonePe Split & Payout Ledger",
        detail:
          "Integrated react-native-phonepe-pg for 30% advance payments, post-cut remaining balance settlement, and admin UTR-verified bank withdrawal approvals.",
      },
      {
        title: "Real-Time Alerts & Cron Jobs",
        detail:
          "Expo Server SDK push notifications for booking confirmations, reschedules, and staff invitations, paired with node-cron scheduled checks.",
      },
    ],
    screenshots: [
      {
        src: "/projects/stylix/customer-discovery.png",
        title: "Salon Discovery & Filtering",
        category: "Customer App",
        caption:
          "Location-aware salon discovery with Men's, Unisex, and Women's category filters, live Open/Closed badges, distance indicators, and verified star ratings.",
      },
      {
        src: "/projects/stylix/customer-slots.png",
        title: "Barber Selection & Live Slot Calendar",
        category: "Customer App",
        caption:
          "Customers compare barber experience and ratings, browse a 30-day live calendar, and lock exact available time slots without double-booking conflicts.",
      },
      {
        src: "/projects/stylix/customer-checkout.png",
        title: "PhonePe 30% Advance Checkout",
        category: "Customer App",
        caption:
          "Transparent payment sheet showing service total, 30% advance, ₹9 booking fee, and remaining 70% balance payable via Cash or UPI after the haircut.",
      },
      {
        src: "/projects/stylix/customer-bookings.png",
        title: "Booking Management & Verified Reviews",
        category: "Customer App",
        caption:
          "Track upcoming confirmed slots, trigger 1-tap rescheduling, pay the remaining balance online, and submit verified post-service reviews.",
      },
      {
        src: "/projects/stylix/barber-dashboard.png",
        title: "Barber Live Chair Queue",
        category: "Barber Workspace",
        caption:
          "Shows the next client spotlight card, pre-paid 30% advance confirmation badge, completed vs. remaining slots, and today's queue status.",
      },
      {
        src: "/projects/stylix/barber-earnings.png",
        title: "Barber Earnings & Cash/Online Split",
        category: "Barber Workspace",
        caption:
          "Daily, weekly, and monthly revenue breakdown automatically separating online PhonePe advances from cash collected at the chair.",
      },
      {
        src: "/projects/stylix/owner-studio.png",
        title: "Owner Executive Studio",
        category: "Shop Owner",
        caption:
          "Multi-barber salon dashboard displaying today's and monthly revenue, quick management shortcuts (Barbers, Services, Bookings, Payouts), and live chair feed.",
      },
      {
        src: "/projects/stylix/owner-payouts.png",
        title: "Barber-Wise Revenue & Bank Withdrawals",
        category: "Shop Owner",
        caption:
          "Per-barber revenue leaderboard with available settled balance and 1-tap direct bank withdrawal requests.",
      },
      {
        src: "/projects/stylix/admin-console.png",
        title: "Super Admin Platform Console",
        category: "Super Admin",
        caption:
          "Platform-wide overview tracking total active salons, registered users, pending KYC shop verifications, and withdrawal approval queues.",
      },
      {
        src: "/projects/stylix/admin-reconcile.png",
        title: "Shop Verification & UTR Reconciliation",
        category: "Super Admin",
        caption:
          "Paise-level PhonePe settlement matching, ₹9 platform fee deduction auditing, UTR reference logging, and payout approval controls.",
      },
    ],
    isExpanded: true,
  },
  {
    id: "befach",
    title: "Befach",
    subtitle:
      "End-to-end B2B global import platform connecting Indian businesses with verified international factories.",
    role: "Full Stack Engineer",
    period: {
      start: "05.2025",
      end: "09.2025",
    },
    link: "https://www.befach.com",
    skills: [
      "Next.js",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Hostinger",
      "B2B E-commerce",
    ],
    description: `A robust B2B e-commerce platform facilitating business-to-business bulk ordering and catalog browsing.
- Engineered a highly responsive, user-friendly frontend using Next.js, optimized for seamless user flow and fast load times.
- Designed and integrated secure, scalable backend APIs using Django and Django REST Framework.
- Deployed the complete solution on Hostinger with optimized caching and PostgreSQL database configuration.
`,
    summary: `Befach International is an end-to-end B2B cross-border import platform that makes sourcing and importing from global warehouses (including China and India) as straightforward as local wholesale ordering.

The platform combines a high-speed Next.js B2B catalog and storefront with Django REST Framework APIs and PostgreSQL—supporting bulk MOQ pricing, instant INR landed-cost calculation (air, sea, customs duty, and delivery), quote workflows, and 5-stage international shipment tracking.`,
    highlights: [
      "Multi-category B2B marketplace browsing with factory-direct pricing, MOQs, buying trends, and HS-code / image-assisted product search.",
      "Transparent landed-price product pages comparing China ex-works price, air freight (7–15 days), sea freight, and sample pricing in INR.",
      "Dedicated Quote & Sample Request workflow with mobile/WhatsApp verification, quantity estimation, and destination city routing.",
      "5-step order tracking pipeline (Dispatched from China → Arrived in India → Local City → Out for Delivery → Delivered with GST invoice).",
    ],
    architecture: [
      {
        title: "Next.js B2B Storefront",
        detail:
          "Responsive SSR/ISR frontend engineered for fast catalog discovery across hundreds of categories, trending feeds, and rich product specification tabs.",
      },
      {
        title: "Django & DRF Backend APIs",
        detail:
          "Modular REST APIs handling catalog search, supplier verification metadata, RFQ quote submissions, and shipment milestone tracking.",
      },
      {
        title: "PostgreSQL Data Layer",
        detail:
          "Relational schema modeling products, tiered MOQ pricing, air/sea freight estimates, supplier certifications, and customer quotes.",
      },
      {
        title: "Production Deployment & Caching",
        detail:
          "Deployed on Hostinger with tuned caching and media optimization for consistent performance under heavy catalog browsing.",
      },
    ],
    screenshots: [
      {
        src: "/projects/befach/home.webp",
        title: "B2B Marketplace Homepage",
        category: "Storefront",
        caption:
          "Main import portal featuring left-rail category navigation, HS-code/product search, buyer protection highlights, and Trending / High-Demand wholesale sections.",
      },
      {
        src: "/projects/befach/product-detail.webp",
        title: "Product Detail & Landed Cost Calculator",
        category: "Catalog & Pricing",
        caption:
          "Detailed product view displaying China ex-works price, MOQ, certifications (CE/RoHS), air vs. sea India-delivered INR rates, and instant cart/quote actions.",
      },
      {
        src: "/projects/befach/services.webp",
        title: "End-to-End Import Services Page",
        category: "Services",
        caption:
          "Dedicated overview of Befach's 5 core import services: factory sourcing across 10+ countries, pre-shipment QC, customs clearance, freight, and OEM.",
      },
      {
        src: "/projects/befach/quote.webp",
        title: "RFQ & Bulk Quote Request Page",
        category: "Lead & Quote Flow",
        caption:
          "Multi-tab quote, sample order, contact, and supplier onboarding form with WhatsApp/mobile verification and destination routing.",
      },
      {
        src: "/projects/befach/track.webp",
        title: "5-Step Shipment Tracking Portal",
        category: "Order Tracking",
        caption:
          "Public and account-based shipment tracker letting importers enter BF-* order codes to inspect customs clearance and delivery milestones.",
      },
    ],
  },
  {
    id: "daralkuwait",
    title: "Dar Al Kuwait",
    subtitle:
      "Luxury perfume & attar e-commerce storefront, CMS, and multi-module admin panel built with Next.js, Express, Prisma, and PostgreSQL.",
    role: "Full Stack Engineer",
    period: {
      start: "10.2025",
    },
    skills: [
      "Next.js",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "AWS",
      "Tailwind CSS",
      "Zustand",
      "NextAuth",
      "Cloudinary",
      "Razorpay",
      "E-commerce",
    ],
    description: `Premium e-commerce platform for Dar Al Kuwait, a Kuwait-based perfume and attar brand.
- Developed a high-performance storefront using Next.js, Framer Motion, Swiper, and Tailwind CSS with animated hero panels, multi-language switching, and SEO-friendly product/category slugs.
- Built a dedicated Next.js Admin Panel and RBAC-protected REST API for managing products, variants, category attributes, homepage CMS, orders, and inventory.
- Engineered backend services using Node.js, Express, Prisma, PostgreSQL, Cloudinary media storage, and Razorpay checkout.
`,
    summary: `Dar Al Kuwait is a full-featured luxury fragrance and attar e-commerce platform built to deliver an editorial shopping experience paired with an internal operations and CMS admin suite.

The platform pairs a Next.js storefront (with animated hero transitions, category attribute filtering, variant selection, cart drawer, and checkout) with an Express + Prisma + PostgreSQL API and a dedicated Next.js Admin Panel.`,
    highlights: [
      "Custom animated storefront featuring split-panel hero transitions, trending category showcases, and multi-language support.",
      "Advanced shop filtering by category, price range, fragrance family, bottle size, best sellers, and new arrivals.",
      "SEO-friendly product and category slugs with variant-level pricing, fragrance notes, reviews, and quick add-to-cart.",
      "RBAC-secured Node.js + Express + Prisma + PostgreSQL backend integrated with Cloudinary media uploads and Razorpay payments.",
    ],
    architecture: [
      {
        title: "Next.js & Framer Motion Storefront",
        detail:
          "Responsive storefront with animated brand loader, interactive hero, Swiper product carousels, and Zustand/Context state management.",
      },
      {
        title: "Dedicated Next.js Admin Panel",
        detail:
          "Separate NextAuth-protected operations dashboard for managing fragrance catalogs, category attributes, homepage CMS sections, and orders.",
      },
      {
        title: "Express, Prisma & PostgreSQL API",
        detail:
          "Modular REST API using Prisma ORM over PostgreSQL with role-based access control, cart sessions, and order stock validation.",
      },
      {
        title: "Cloudinary, Razorpay & AWS",
        detail:
          "Integrated Cloudinary for optimized product imagery, Razorpay for online payments, and AWS/NGINX deployment scripts.",
      },
    ],
    screenshots: [
      {
        src: "/projects/daralkuwait/home.webp",
        title: "Editorial Perfume Storefront Homepage",
        category: "Storefront",
        caption:
          "Split-panel hero showcasing the Dar Al Kuwait brand, gold accent bottle artwork, animated Shop Now CTA, and Trending Category section.",
      },
      {
        src: "/projects/daralkuwait/shop.webp",
        title: "Shop Catalog & Multi-Facet Filtering",
        category: "Catalog",
        caption:
          "Product listing grid with sort controls, quick-filter tabs (Best Sellers, New Arrivals, Gift Sets), filter drawer, and discounted INR pricing.",
      },
      {
        src: "/projects/daralkuwait/categories.webp",
        title: "Fragrance Categories Directory",
        category: "Discovery",
        caption:
          "Curated category showcase presenting dedicated fragrance collections with custom imagery and hover navigation.",
      },
      {
        src: "/projects/daralkuwait/product-detail.webp",
        title: "Product Detail, Variants & Fragrance Notes",
        category: "Product Page",
        caption:
          "Product showcase with thumbnail gallery, quantity selector, Buy Now & Cart actions, and tabbed Description, Fragrance Notes, and Reviews.",
      },
    ],
  },
  {
    id: "invoice-inventory-management",
    title: "Invoice & Inventory Management",
    subtitle:
      "Barcode-scannable product inventory, drag-and-drop VAT invoice builder, delivery notes, and automated PDF/DOCX document generation.",
    role: "Full Stack Developer",
    period: {
      start: "03.2025",
      end: "03.2025",
    },
    skills: [
      "Next.js",
      "React",
      "Redux Toolkit",
      "TanStack Table",
      "Django",
      "Django REST Framework",
      "WeasyPrint",
      "Barcode Scanning",
      "Tailwind CSS",
      "Inventory Management",
    ],
    description: `An enterprise invoice, delivery note, and barcode-scannable inventory management platform built with Next.js and Django.
- Built a Product & Inventory Management module using TanStack Table with 900+ SKUs, CSV/Excel bulk import, barcode/product-code indexing, inline editing, and bulk deletion.
- Engineered a drag-and-drop Invoice & Delivery Note builder (@dnd-kit + React Hook Form + Zod) supporting instant barcode scanning, keyboard-navigable product-code/description autocomplete, and automatic VAT Code A (0%) / B (20%) calculations.
- Implemented a Django REST Framework backend with JWT HTTP-only cookie authentication, WeasyPrint PDF rendering, and python-docx spreadsheet/document exports.
`,
    summary: `Invoice & Inventory Management is a full-stack B2B wholesale billing and stock-catalog system designed for fast counter and warehouse workflows where staff scan product barcodes or type product codes to assemble VAT-compliant invoices and delivery notes in seconds.

The Next.js 15 frontend pairs Redux Toolkit state persistence with TanStack Table and @dnd-kit drag-and-drop line items, communicating with a Django REST Framework backend secured by JWT cookies and equipped with WeasyPrint PDF and DOCX generators.`,
    highlights: [
      "Scannable product workflow: scanning a barcode or typing a product code/description triggers debounced live lookup and auto-fills item details, unit, and VAT code.",
      "Inventory Management powered by TanStack Table with pagination, search, CSV/Excel bulk upload, modal editing, and multi-row deletion.",
      "Drag-and-drop invoice & delivery note line-item table (@dnd-kit) with automatic VAT Code A (0%) / Code B (20%) totals, grand total calculation, brand logo, and signature upload.",
      "One-click backend generation of print-ready PDFs (WeasyPrint) and editable DOCX documents for both VAT Invoices and Delivery Notes.",
    ],
    architecture: [
      {
        title: "Scannable Invoice & Delivery Builder",
        detail:
          "Built with React Hook Form, Zod validation, Redux Toolkit persistence, and @dnd-kit sortable line items featuring auto-focused barcode input for scanner hardware.",
      },
      {
        title: "TanStack Inventory Management",
        detail:
          "Server-paginated product catalog supporting barcode & product-code search, CSV/XLSX bulk import, VAT code assignment, and batch delete actions.",
      },
      {
        title: "Django REST & JWT Cookie Auth",
        detail:
          "Django + DRF API protected by SimpleJWT HTTP-only cookies, Next.js edge middleware verification, token blacklisting, and optional reCAPTCHA.",
      },
      {
        title: "Automated PDF & DOCX Export",
        detail:
          "Backend document pipeline using WeasyPrint HTML-to-PDF and python-docx with uploaded company branding and digital signatures.",
      },
    ],
    screenshots: [
      {
        src: "/projects/invoice-management/products.webp",
        title: "Product & Scannable Inventory Management",
        category: "Inventory",
        caption:
          "TanStack Table catalog displaying product codes, barcodes, descriptions, units, and VAT codes alongside CSV/Excel import, search, and quick-add controls.",
      },
      {
        src: "/projects/invoice-management/create-invoice.webp",
        title: "VAT Invoice Builder & Client Details",
        category: "Invoicing",
        caption:
          "Invoice workspace with brand logo upload, company address, customer billing details, Invoice/PO/VAT numbers, and saved draft indicators.",
      },
      {
        src: "/projects/invoice-management/delivery-notes.webp",
        title: "Delivery Notes Management",
        category: "Logistics",
        caption:
          "Dedicated Delivery Notes workflow sharing scannable product lookup with delivery-specific numbering, unit fields, and one-click invoice conversion.",
      },
      {
        src: "/projects/invoice-management/admin-home.webp",
        title: "Enterprise Admin Portal",
        category: "Dashboard",
        caption:
          "Authenticated admin portal for AK Enterprise providing sidebar navigation across Delivery Notes, Invoices, and Product Management.",
      },
    ],
  },
]

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.id === slug)
}

export function findNeighbourProject(slug: string) {
  const index = PROJECTS.findIndex((project) => project.id === slug)
  if (index === -1) {
    return { previous: null, next: null }
  }

  return {
    previous: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  }
}
