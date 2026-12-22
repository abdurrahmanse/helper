export const landingStats = [
  { label: "Professionals Guided", value: "2,400+", detail: "Doctors, nurses, engineers & more" },
  { label: "Direct-Apply Tutorials", value: "45+", detail: "Official employer & visa portals" },
  { label: "Country Guides", value: "14", detail: "UK, EU, Gulf, Canada & APAC" },
  { label: "Middleman Commissions", value: "0%", detail: "100% independent guidance" },
] as const;

export const coreServices = [
  {
    id: "job-search",
    title: "Global Job Search Guidance",
    description:
      "Learn how to find verified vacancies directly on official hospital trusts, corporate career pages, and government job boards.",
    badge: "Direct Search",
  },
  {
    id: "direct-apply",
    title: "Direct Application Tutorials",
    description:
      "Step-by-step walkthroughs for applying directly to international employers without paying unauthorized brokers or intermediaries.",
    badge: "No Middlemen",
  },
  {
    id: "cv-prep",
    title: "International CV Preparation",
    description:
      "ATS-verified clinical, technical, and executive CVs tailored to NHS, Europass, Canadian, and Gulf recruiter standards.",
    badge: "ATS Verified",
  },
  {
    id: "profile-setup",
    title: "Professional Profile Setup",
    description:
      "Optimize your LinkedIn, NHS Trac, Make-it-in-Germany, and international licensing profiles so hiring managers find you directly.",
    badge: "Visibility",
  },
  {
    id: "work-visa",
    title: "Work Visa & Documentation Guidance",
    description:
      "Clear checklists for e-Passports, Police Clearance, MOFA attestation, DataFlow/EPIC verification, and embassy visa filing.",
    badge: "Paperwork",
  },
  {
    id: "pr-pathways",
    title: "PR & Immigration Information",
    description:
      "Structured overviews of long-term settlement pathways including Express Entry, EU Blue Card, Indefinite Leave to Remain, and Skilled Migration.",
    badge: "Long-Term",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Assess Your Eligibility & Corridor",
    description:
      "Review your profession, qualifications, language readiness, and target countries to choose realistic international pathways.",
  },
  {
    step: "02",
    title: "Build Your International CV & Profiles",
    description:
      "Upgrade your CV, cover letters, and online profiles to meet global ATS and clinical/technical employer standards.",
  },
  {
    step: "03",
    title: "Prepare Passports & Verified Documents",
    description:
      "Follow our structured document checklist for e-Passports, Police Clearance, degree attestation, and licensing verification.",
  },
  {
    step: "04",
    title: "Apply Directly to Global Employers",
    description:
      "Use our direct application tutorials to submit strong applications straight to verified hospitals, companies, and official portals.",
  },
  {
    step: "05",
    title: "Navigate Work Visas & PR Clarity",
    description:
      "Understand official sponsorship rules, embassy checklists, and long-term permanent residency pathways with full transparency.",
  },
] as const;

export const careerResources = [
  {
    id: "cv-studio",
    title: "Interactive CV Studio & ATS Scorer",
    category: "Tool",
    description:
      "Drag and drop CV sections for NHS, Europass, or Gulf formats and score your resume against international ATS criteria.",
    href: "/cv-guide",
    cta: "Open CV Studio",
  },
  {
    id: "doc-tracker",
    title: "Document Readiness Tracker",
    category: "Checklist",
    description:
      "Track your e-Passport, Police Clearance, BMDC/BNMC Good Standing, MOFA attestation, and language test progress in one place.",
    href: "/documents",
    cta: "Track Documents",
  },
  {
    id: "professions-hub",
    title: "Profession Pathways Directory",
    category: "All Professions",
    description:
      "Dedicated roadmaps for doctors, registered nurses, pharmacists, engineers, IT specialists, hospitality staff, and skilled trades.",
    href: "/professions",
    cta: "Explore Professions",
  },
  {
    id: "country-guides",
    title: "Country & Visa Guides",
    category: "Global Corridors",
    description:
      "Compare work visa streams, language rules, attestation sequences, and PR pathways across the UK, Germany, UAE, Canada, and Japan.",
    href: "/destinations",
    cta: "Read Country Guides",
  },
] as const;

export const aboutPillars = [
  {
    title: "Independent Guidance, Never a Recruitment Agency",
    description:
      "HELPER does not act as a labor broker or charge placement commissions. We empower you with the knowledge, documents, and tutorials to apply directly.",
  },
  {
    title: "Transparent & Ethical — Zero False Guarantees",
    description:
      "Hiring decisions belong strictly to employers, and visa or PR approvals belong strictly to governments. We never promise guaranteed jobs or visas.",
  },
  {
    title: "Built for Every Profession",
    description:
      "Whether you are an MBBS doctor, ICU nurse, civil engineer, software developer, chef, or certified technician in Bangladesh or abroad, our frameworks adapt to your field.",
  },
] as const;

export const testimonialsData = [
  {
    id: "t1",
    name: "Dr. Tahmid Chowdhury",
    initials: "TC",
    role: "Registrar Physician • NHS Direct Applicant (UK)",
    quote:
      "HELPER showed me how to structure my clinical CV for NHS Trac and organize my BMDC Good Standing and GMC documents without paying any middleman.",
  },
  {
    id: "t2",
    name: "Nusrat Jahan, RN",
    initials: "NJ",
    role: "ICU Registered Nurse • Direct Hospital Applicant (UAE)",
    quote:
      "The DataFlow PSV and MOFA attestation checklist removed all the confusion. I applied directly to hospital portals with confidence.",
  },
  {
    id: "t3",
    name: "Engr. Ashraful Islam",
    initials: "AI",
    role: "Mechanical Engineer • Chancenkarte & Blue Card Guide (Germany)",
    quote:
      "From ZAB degree recognition to Europass CV structuring, HELPER gave me a clear, honest roadmap with zero false promises.",
  },
  {
    id: "t4",
    name: "Sadia Afrin",
    initials: "SA",
    role: "Software Engineer • Express Entry & Direct Tech Search (Canada)",
    quote:
      "The ATS checklist and WES documentation tracker helped me prepare a complete, professional profile for international tech recruiters.",
  },
] as const;

export const faqItems = [
  {
    q: "Is HELPER a recruitment agency? Do you guarantee a job or visa?",
    a: "No. HELPER is strictly an independent global career guidance and application support platform. We do not recruit on behalf of employers and we never promise or guarantee job offers, work visas, or permanent residency. Final decisions are always made by employers and official immigration authorities.",
  },
  {
    q: "How does HELPER help me avoid unnecessary intermediaries?",
    a: "We teach you how to locate official employer portals, prepare country-specific CVs and profiles, verify your own documents, and submit direct applications yourself—so you stay in full control of your career and avoid unauthorized brokers.",
  },
  {
    q: "Which professions do your guides and support cover?",
    a: "Our guidance covers all major international career tracks: doctors (MBBS/FCPS), registered nurses, pharmacists, allied health professionals, civil/mechanical/electrical engineers, software and IT specialists, hospitality staff, and certified skilled trades.",
  },
  {
    q: "Do you help with work visa and PR information?",
    a: "Yes. We provide structured, up-to-date educational guides on work visa categories (such as UK Skilled Worker, Germany Chancenkarte/Blue Card, Gulf employment visas, Japan SSW) and PR pathways (like Canada Express Entry) so you understand official eligibility and documentation requirements.",
  },
  {
    q: "How can I check if my passport, certificates, and CV are ready?",
    a: "Start with our free interactive Document Readiness Tracker and CV Studio right on this website, or submit a Readiness Assessment for personalized feedback from our guidance desk.",
  },
] as const;
