// ═══════════════════════════════════════════════════════════════════
// FIRM CONFIGURATION
// Edit this file to customise the chatbot for any law firm.
// All chatbot responses, branding and links are driven from here.
// ═══════════════════════════════════════════════════════════════════

export const FIRM = {
  name:       'Harrington & Cole LLP',
  shortName:  'Harrington & Cole',
  tagline:    'Compassionate Family Law. Decisive Results.',
  founded:    '1998',

  // ── Contact ──────────────────────────────────────────────────────
  phone:    '(212) 555-0192',
  email:    'enquiries@harringtoncole.com',
  address:  '488 Park Avenue, Suite 1200, New York, NY 10022',

  // ── Website page routes ──────────────────────────────────────────
  pages: {
    home:          '/',
    about:         '/about',
    services:      '/services',
    team:          '/our-team',
    contact:       '/contact',
    consultation:  '/book-consultation',
    faqs:          '/faqs',
    blog:          '/resources',
  },

  // ── Office hours ─────────────────────────────────────────────────
  hours: [
    { day: 'Monday – Thursday', hours: '9:00 AM – 6:00 PM' },
    { day: 'Friday',            hours: '9:00 AM – 5:00 PM' },
    { day: 'Saturday',          hours: 'By appointment only' },
    { day: 'Sunday',            hours: 'Closed' },
  ],

  // ── Practice areas ───────────────────────────────────────────────
  practiceAreas: [
    {
      id:    'divorce',
      name:  'Divorce & Separation',
      icon:  '⚖️',
      short: 'Guiding you through the divorce process with clarity and care.',
      description:
        'We handle both contested and uncontested divorces, helping clients navigate asset division, spousal support and the legal steps required to dissolve a marriage under New York law. Our attorneys focus on protecting your interests while minimising conflict wherever possible.',
      link:  '/services/divorce',
    },
    {
      id:    'custody',
      name:  'Child Custody & Visitation',
      icon:  '👨‍👩‍👦',
      short: 'Putting children first in every custody matter.',
      description:
        'We represent parents in custody disputes, parenting plan negotiations and modification proceedings. We advocate for arrangements that serve the best interests of your children while protecting your parental rights.',
      link:  '/services/custody',
    },
    {
      id:    'support',
      name:  'Child & Spousal Support',
      icon:  '💼',
      short: 'Fair support arrangements enforced and upheld.',
      description:
        'Our team assists with establishing, modifying and enforcing child support and alimony orders. We ensure support arrangements are calculated correctly and reflect your financial circumstances.',
      link:  '/services/support',
    },
    {
      id:    'property',
      name:  'Property Division',
      icon:  '🏠',
      short: 'Equitable distribution of marital assets.',
      description:
        'New York follows equitable distribution principles. We help identify, value and divide marital assets — including real estate, businesses, retirement accounts and investments — fairly and in accordance with the law.',
      link:  '/services/property',
    },
    {
      id:    'adoption',
      name:  'Adoption',
      icon:  '❤️',
      short: 'Helping families grow through the legal adoption process.',
      description:
        'We guide prospective adoptive parents through domestic adoption, stepparent adoption and guardianship proceedings, ensuring all legal requirements are met efficiently and compassionately.',
      link:  '/services/adoption',
    },
    {
      id:    'prenup',
      name:  'Prenuptial Agreements',
      icon:  '📋',
      short: 'Protecting your future with clear pre-marriage agreements.',
      description:
        'We draft and review prenuptial and postnuptial agreements that protect both parties\' interests. A well-drafted agreement provides peace of mind and clarity — whatever the future holds.',
      link:  '/services/prenuptial-agreements',
    },
    {
      id:    'dv',
      name:  'Domestic Violence & Protective Orders',
      icon:  '🛡️',
      short: 'Urgent legal protection when you need it most.',
      description:
        'We provide immediate assistance in obtaining orders of protection and restraining orders, and represent clients in related family court proceedings. Your safety is our first priority.',
      link:  '/services/protective-orders',
    },
    {
      id:    'mediation',
      name:  'Mediation & Collaborative Law',
      icon:  '🤝',
      short: 'Resolving disputes without courtroom conflict.',
      description:
        'For many families, mediation offers a less adversarial path. Our attorneys are trained mediators who can help parties reach mutually acceptable agreements on all aspects of family law disputes.',
      link:  '/services/mediation',
    },
  ],

  // ── FAQs ─────────────────────────────────────────────────────────
  faqs: [
    {
      q: 'How much does a divorce cost?',
      a: 'The cost of a divorce in New York varies significantly depending on whether it is contested or uncontested, and the complexity of assets and custody issues involved. We offer a free initial 30-minute consultation to discuss your specific circumstances and provide a transparent fee estimate.',
    },
    {
      q: 'How long does a divorce take?',
      a: 'An uncontested divorce in New York can be finalised in as little as 3–6 months. Contested divorces, particularly those involving complex asset division or custody disputes, can take considerably longer. We will give you an honest timeline assessment during your consultation.',
    },
    {
      q: 'Do I need a lawyer for my divorce?',
      a: 'While it is legally possible to represent yourself, divorce — even an apparently straightforward one — involves significant legal and financial decisions that can have long-term consequences. We strongly recommend independent legal advice to ensure your rights and interests are protected.',
    },
    {
      q: 'What is the difference between legal separation and divorce?',
      a: 'A legal separation allows spouses to live apart and divide assets and responsibilities without formally ending the marriage. Divorce legally dissolves the marriage. Some couples choose separation for religious, financial or insurance reasons. We can advise which option suits your situation.',
    },
    {
      q: 'How is child custody decided?',
      a: 'New York courts determine custody based on the "best interests of the child" standard, considering factors such as each parent\'s relationship with the child, stability of each home, the child\'s wishes (depending on age), and each parent\'s ability to meet the child\'s needs.',
    },
    {
      q: 'Can I modify an existing custody or support order?',
      a: 'Yes. Family court orders can be modified if there has been a substantial change in circumstances — such as a change in income, relocation, or a significant change in a child\'s needs. We can help you file for modification and present the strongest possible case.',
    },
    {
      q: 'Do you offer payment plans?',
      a: 'We understand that legal fees can be a concern. We offer transparent fee arrangements and can discuss payment plans during your initial consultation. We will always be upfront about costs before you commit to any services.',
    },
    {
      q: 'Is my conversation with the firm confidential?',
      a: 'Absolutely. All communications with our attorneys are protected by attorney-client privilege. Everything you share with us remains strictly confidential.',
    },
  ],

  // ── Branding colours ─────────────────────────────────────────────
  colors: {
    primary:    '#1a3a5c',   // navy
    secondary:  '#c9a84c',   // gold
    background: '#ffffff',
    surface:    '#f8fafc',
    text:       '#0f172a',
  },
} as const

export type FirmConfig = typeof FIRM
