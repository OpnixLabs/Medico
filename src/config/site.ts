export interface NavLink {
  label: string;
  href: string;
}

export interface NavDropdown {
  label: string;
  items: NavLink[];
}

export interface TrustBadge {
  name: string;
  initials: string;
  src?: string;
  fallbackClassName: string;
}

export interface CategoryStat {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface MedicineCategory {
  brand: string;
  title: string;
  summary?: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  inquiryTopic: string;
  stats: CategoryStat[];
  featured?: boolean;
}

export interface StockItem {
  name: string;
  genericName: string;
  manufacturer: string;
  category: string;
  mrp: string;
  ptr: string;
  ptc: string;
  status: "In Stock" | "Limited";
}

export interface ComparisonColumn {
  title: string;
  variant: "muted" | "dark";
  items: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  initials: string;
  src?: string;
  fallbackClassName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href?: string }[];
}

export const siteConfig = {
  name: "medico",
  ctaLabel: "WhatsApp Us",
  ctaHref: "#licenses",
  callLabel: "Call Shop",
  shop: {
    firmName: "Medico Chemist & Druggist",
    licenseHolder: "Rajesh Kumar Verma",
    form20Number: "UP-LKO-20-104829",
    form21Number: "UP-LKO-21-104830",
    issuingAuthority: "UP Food Safety & Drug Administration (FSDA)",
    address: "Shop No. 14, Ground Floor, Hazratganj Market, Lucknow, UP 226001",
    shortAddress: "Hazratganj, Lucknow, UP",
    phoneDisplay: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsappNumber: "919876543210",
    email: "hello@medico-up.example",
    timings: "Mon – Sun: 8:00 AM – 10:30 PM",
    lastStockUpdated: "December 26, 2026",
    showHospitalPricing: false,
    counterUrl: "https://medico-up.example",
    demoNotice:
      "Demo Template — Replace license numbers, pharmacist details, and contact info with your store's official records.",
    prescriptionPolicy:
      "Schedule H and Schedule H1 medicines are dispensed strictly against a valid prescription from a Registered Medical Practitioner.",
    prohibitedNotice:
      "Narcotic Drugs, Psychotropic Substances (NDPS), and Schedule X medicines are not promoted or sold through WhatsApp or online inquiries.",
  },
  pharmacist: {
    name: "Dr. Amit Sharma",
    qualification: "B.Pharm (Registered Pharmacist)",
    registrationNumber: "UPPC-2019-48215",
    council: "Uttar Pradesh Pharmacy Council (UPPC)",
    initials: "AS",
    status: "Active Supervision",
  },
  topNavLinks: [
    { label: "Licenses", href: "/#licenses" },
    { label: "How It Works", href: "/#how-it-works" },
  ] satisfies NavLink[],
  navDropdowns: [
    {
      label: "About Medico",
      items: [
        { label: "Our Shop", href: "/#about" },
        { label: "Licenses & Pharmacist", href: "/#licenses" },
        { label: "How It Works", href: "/#how-it-works" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      label: "Categories",
      items: [
        { label: "Prescription Medicines", href: "/#categories" },
        { label: "Daily OTC & Wellness", href: "/#categories" },
        { label: "Medical Devices", href: "/#categories" },
        { label: "Customer Reviews", href: "/#testimonials" },
      ],
    },
  ] satisfies NavDropdown[],
  hero: {
    ratingText: "UP FSDA Licensed Pharmacy",
    statText: "Form 20 & 21 Verified · Hazratganj, Lucknow",
    headline: "Trusted medicines\nfrom your licensed UP shop.",
    description:
      "View our official Drug License details, registered pharmacist credentials, and weekly-updated medicine stock list—or message us on WhatsApp for quick availability checks.",
    primaryCta: {
      label: "WhatsApp Us",
      inquiryTopic: "Medicine availability & order inquiry",
    },
    secondaryCta: {
      label: "View Licenses",
      href: "#licenses",
    },
    badges: [
      {
        name: "Dr. Ananya Verma",
        initials: "AV",
        src: "https://images.unsplash.com/photo-1659353886868-753b0c5c5772?auto=format&fit=crop&w=160&h=160&q=80&crop=faces",
        fallbackClassName: "bg-emerald-900 text-emerald-50",
      },
      {
        name: "Dr. Amit Sharma",
        initials: "AS",
        src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=160&h=160&q=80&crop=faces",
        fallbackClassName: "bg-teal-800 text-teal-50",
      },
      {
        name: "Dr. Kavita Singh",
        initials: "KS",
        src: "https://images.unsplash.com/photo-1659353888242-e7c29b331c61?auto=format&fit=crop&w=160&h=160&q=80&crop=faces",
        fallbackClassName: "bg-green-900 text-green-50",
      },
      {
        name: "Dr. Rohit Gupta",
        initials: "RG",
        src: "https://images.unsplash.com/photo-1659353887730-51c3c6b64264?auto=format&fit=crop&w=160&h=160&q=80&crop=faces",
        fallbackClassName: "bg-emerald-800 text-emerald-50",
      },
    ] satisfies TrustBadge[],
  },
  results: {
    headingPrimary: "Essential categories",
    headingMuted: "verified & in stock.",
    description:
      "Browse what we keep stocked every week. Click any category to check availability on WhatsApp or call our counter directly.",
    caseStudies: [
      {
        brand: "Prescription Care",
        title:
          "Genuine prescription medicines dispensed by a registered pharmacist",
        summary:
          "Regular refills for diabetes, blood pressure, cardiac, and chronic care—sourced directly from authorized distributors with valid batch bills.",
        image:
          "https://images.unsplash.com/photo-1741896135490-4062a3b21abf?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Verified prescription medicines and wellness bottles",
        ctaLabel: "Enquire on WhatsApp",
        inquiryTopic: "Prescription Medicines",
        featured: true,
        stats: [
          {
            value: "Form 20/21",
            label: "FSDA licensed retail",
            highlight: true,
          },
          { value: "100%", label: "batch-verified stock" },
        ],
      },
      {
        brand: "Daily OTC & Wellness",
        title: "Fever, cold, vitamins, ORS, and everyday family healthcare",
        image:
          "https://images.unsplash.com/photo-1562243061-204550d8a2c9?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Green capsules spilling from a prescription medicine bottle",
        ctaLabel: "Enquire on WhatsApp",
        inquiryTopic: "Daily OTC & Wellness",
        stats: [
          { value: "Weekly", label: "stock list updates", highlight: true },
          { value: "Same Day", label: "counter pickup" },
        ],
      },
      {
        brand: "Baby Care & Devices",
        title:
          "Digital thermometers, glucometers, BP monitors, and first-aid kits",
        image:
          "https://images.unsplash.com/photo-1577401132921-cb39bb0adcff?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Assorted medical tablets and blister packs",
        ctaLabel: "Enquire on WhatsApp",
        inquiryTopic: "Baby Care & Medical Devices",
        stats: [
          { value: "Genuine", label: "manufacturer warranty", highlight: true },
          { value: "Local", label: "counter support" },
        ],
      },
    ] satisfies MedicineCategory[],
  },
  stockInventory: {
    headingPrimary: "Weekly medicine",
    headingMuted: "stock list.",
    description:
      "Updated every week in accordance with UP FSDA transparency guidelines. Confirm batch availability on WhatsApp before visiting.",
    items: [
      {
        name: "Dolo 650 mg Tablet (15s)",
        genericName: "Paracetamol 650 mg",
        manufacturer: "Micro Labs Ltd.",
        category: "OTC / Fever",
        mrp: "₹34.00",
        ptr: "₹24.50",
        ptc: "₹32.00",
        status: "In Stock",
      },
      {
        name: "Augmentin 625 Duo Tablet (10s)",
        genericName: "Amoxycillin + Clavulanic Acid",
        manufacturer: "GSK Pharmaceuticals",
        category: "Prescription (Rx)",
        mrp: "₹223.00",
        ptr: "₹168.00",
        ptc: "₹210.00",
        status: "In Stock",
      },
      {
        name: "Pan-D Capsule (15s)",
        genericName: "Pantoprazole + Domperidone",
        manufacturer: "Alkem Laboratories",
        category: "Prescription (Rx)",
        mrp: "₹215.00",
        ptr: "₹155.00",
        ptc: "₹200.00",
        status: "In Stock",
      },
      {
        name: "Electral ORS Powder (21.8 g)",
        genericName: "Oral Rehydration Salts",
        manufacturer: "FDC Limited",
        category: "Hydration / OTC",
        mrp: "₹22.50",
        ptr: "₹16.20",
        ptc: "₹22.00",
        status: "In Stock",
      },
      {
        name: "Glycomet-GP 1 Tablet (15s)",
        genericName: "Glimepiride + Metformin",
        manufacturer: "USV Pvt. Ltd.",
        category: "Diabetes (Rx)",
        mrp: "₹162.00",
        ptr: "₹122.00",
        ptc: "₹155.00",
        status: "In Stock",
      },
      {
        name: "Telma 40 Tablet (15s)",
        genericName: "Telmisartan 40 mg",
        manufacturer: "Glenmark Pharmaceuticals",
        category: "Cardiac / BP (Rx)",
        mrp: "₹248.00",
        ptr: "₹188.00",
        ptc: "₹236.00",
        status: "Limited",
      },
      {
        name: "Shelcal 500 Tablet (15s)",
        genericName: "Calcium + Vitamin D3",
        manufacturer: "Torrent Pharmaceuticals",
        category: "Vitamins / OTC",
        mrp: "₹144.00",
        ptr: "₹105.00",
        ptc: "₹138.00",
        status: "In Stock",
      },
      {
        name: "Accu-Chek Active Strips (25s)",
        genericName: "Blood Glucose Test Strips",
        manufacturer: "Roche Diabetes Care",
        category: "Medical Devices",
        mrp: "₹595.00",
        ptr: "₹465.00",
        ptc: "₹575.00",
        status: "In Stock",
      },
    ] satisfies StockItem[],
  },
  comparison: {
    headingPrimary: "Why families trust",
    headingMuted: "a licensed local shop.",
    description:
      "Every detail verified publicly so you know exactly who dispenses your family's medicines.",
    columns: [
      {
        title: "Unverified online sellers",
        variant: "muted",
        items: [
          "No visible Form 20 / Form 21 drug license numbers",
          "Unclear storage and temperature handling",
          "No direct access to a registered pharmacist",
          "Slow support when a prescription refill is urgent",
          "Hard to verify batch numbers before payment",
        ],
      },
      {
        title: "medico (UP Licensed Pharmacy)",
        variant: "dark",
        items: [
          "Form 20 & Form 21 drug licenses displayed publicly",
          "Direct supervision by a UPPC-registered pharmacist",
          "Weekly-updated stock list with clear date stamp",
          "Quick WhatsApp & phone inquiry for real-time stock",
          "100% genuine medicines with proper GST bill",
        ],
      },
    ] satisfies ComparisonColumn[],
  },
  testimonials: {
    referenceCta: {
      label: "Verify our license details",
      href: "#licenses",
    },
    featured: [
      {
        quote:
          "Seeing the drug license and pharmacist registration right on the website gives real peace of mind. I just WhatsApp the prescription photo and pick it up on my way home.",
        author: "Ramesh Tripathi",
        role: "Local Resident · Hazratganj, Lucknow",
        initials: "RT",
        src: "https://randomuser.me/api/portraits/men/32.jpg",
        fallbackClassName: "bg-emerald-900 text-emerald-50",
      },
      {
        quote:
          "They always stock my father's regular diabetes and blood pressure medicines, and the weekly stock list saves us an unnecessary trip.",
        author: "Neha Srivastava",
        role: "Customer · Gomti Nagar, Lucknow",
        initials: "NS",
        src: "https://randomuser.me/api/portraits/women/63.jpg",
        fallbackClassName: "bg-teal-800 text-teal-50",
      },
      {
        quote:
          "Simple, honest service with a proper bill every single time. Dr. Sharma always takes a minute to explain the dosage clearly.",
        author: "Vikas Mishra",
        role: "Customer · Indira Nagar, Lucknow",
        initials: "VM",
        src: "https://randomuser.me/api/portraits/men/75.jpg",
        fallbackClassName: "bg-green-900 text-green-50",
      },
    ] satisfies Testimonial[],
    strip: [
      {
        quote:
          "Quick WhatsApp replies whenever we need to check if a medicine is in stock.",
        author: "Sunita Agarwal",
        role: "Hazratganj, Lucknow",
        initials: "SA",
        src: "https://randomuser.me/api/portraits/women/47.jpg",
        fallbackClassName: "bg-teal-900 text-teal-50",
      },
      {
        quote:
          "Genuine medicines with proper batch bills and friendly pharmacist guidance.",
        author: "Arvind Shukla",
        role: "Aliganj, Lucknow",
        initials: "AS",
        src: "https://randomuser.me/api/portraits/men/46.jpg",
        fallbackClassName: "bg-emerald-900 text-emerald-50",
      },
      {
        quote:
          "Easy to verify their Form 20 & Form 21 licenses directly using the counter QR code.",
        author: "Priya Pandey",
        role: "Gomti Nagar, Lucknow",
        initials: "PP",
        src: "https://randomuser.me/api/portraits/women/26.jpg",
        fallbackClassName: "bg-green-800 text-green-50",
      },
      {
        quote:
          "The most reliable neighborhood medical shop for our parents' monthly refills.",
        author: "Deepak Yadav",
        role: "Mahanagar, Lucknow",
        initials: "DY",
        src: "https://randomuser.me/api/portraits/men/22.jpg",
        fallbackClassName: "bg-emerald-800 text-emerald-50",
      },
    ] satisfies Testimonial[],
  },
  faq: {
    headingPrimary: "Common\nquestions",
    headingMuted: "about our shop.",
    description:
      "Have a question about medicine availability or prescriptions? Message or call our counter directly.",
    contactEmail: "hello@medico-up.example",
    items: [
      {
        question: "Do I need a prescription to order medicines?",
        answer:
          "Yes. Schedule H and Schedule H1 prescription medicines are dispensed strictly against a valid prescription from a Registered Medical Practitioner. Basic OTC items can be picked up or enquired directly.",
      },
      {
        question: "How can I check if a medicine is available?",
        answer:
          "Check our weekly-updated stock list above, or click any Enquire button to message us on WhatsApp or call the counter directly for live confirmation.",
      },
      {
        question: "Are your UP FSDA drug licenses verified?",
        answer:
          "Yes. Our Form 20 and Form 21 retail drug license numbers, license holder name, and UPPC-registered pharmacist credentials are displayed in the Licenses section and framed inside the shop.",
      },
      {
        question: "How often is the medicine stock list updated?",
        answer:
          "In line with UP FSDA guidelines, the stock inventory on this website is updated at least once every week, with the exact last-updated date shown above the table.",
      },
      {
        question: "Can I buy medicines directly through checkout here?",
        answer:
          "No online payment or account sign-up is needed. Simply send your inquiry or prescription via WhatsApp or call us, and collect or pay directly at the pharmacy.",
      },
      {
        question: "Do you sell restricted or Schedule X medicines online?",
        answer:
          "No. Narcotic Drugs, Psychotropic Substances (NDPS), and Schedule X medicines are strictly prohibited from online promotion or WhatsApp ordering.",
      },
    ] satisfies FaqItem[],
  },
  footer: {
    tagline:
      "UP FSDA-compliant retail pharmacy template for medical shops across Uttar Pradesh. Transparent licensing, pharmacist info, and weekly stock updates.",
    newsletterTitle: "Shop Timings",
    newsletterPlaceholder: "Your work email",
    newsletterCta: "Subscribe",
    copyright: "© 2026 Medico Chemist & Druggist. All rights reserved.",
    columns: [
      {
        title: "Shop",
        links: [
          { label: "Licenses & Pharmacist", href: "/#licenses" },
          { label: "How It Works", href: "/#how-it-works" },
          { label: "Medicine Categories", href: "/#categories" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        title: "Categories",
        links: [
          { label: "Prescription Care", href: "/#categories" },
          { label: "Daily OTC & Wellness", href: "/#categories" },
          { label: "Baby Care & Devices", href: "/#categories" },
          { label: "First-Aid Supplies", href: "/#categories" },
        ],
      },
      {
        title: "Compliance",
        links: [
          { label: "Form 20 & Form 21", href: "/#licenses" },
          { label: "UPPC Pharmacist", href: "/#licenses" },
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms & Conditions", href: "/terms" },
        ],
      },
      {
        title: "Contact",
        links: [
          { label: "Contact Page", href: "/contact" },
          { label: "+91 98765 43210", href: "tel:+919876543210" },
          {
            label: "hello@medico-up.example",
            href: "mailto:hello@medico-up.example",
          },
          { label: "Hazratganj, Lucknow, UP" },
        ],
      },
    ] satisfies FooterColumn[],
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ] satisfies NavLink[],
  },
} as const;
