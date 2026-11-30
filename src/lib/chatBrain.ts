// ═══════════════════════════════════════════════════════════════════
// CHATBOT BRAIN — LOCAL KNOWLEDGE BASE
//
// All responses are generated from firm-approved information only.
// No external AI API calls. No legal advice. No outcome predictions.
// This module is the single source of truth for all chatbot responses.
// ═══════════════════════════════════════════════════════════════════

import { FIRM } from '../config/firm'

export type MessageRole = 'assistant' | 'user' | 'system'

export interface Message {
  id:        string
  role:      MessageRole
  content:   string
  timestamp: Date
  isTyping?: boolean
}

// ── Intent patterns ───────────────────────────────────────────────
const PATTERNS = {
  greeting:      /\b(hello|hi|hey|good (morning|afternoon|evening)|howdy|greetings)\b/i,
  services:      /\b(service|practice area|area of law|speciali[sz]e|handle|deal with|help with|what do you do|offer)\b/i,
  divorce:       /\b(divorce|separate|separation|dissolve|end (a |my )?marriage|split|marital)\b/i,
  custody:       /\b(custody|parenting|parental rights?|access|visitation|see (my |the )?child|children)\b/i,
  support:       /\b(support|alimony|maintenance|child support|spousal support|financial support|pay(ing)?)\b/i,
  property:      /\b(property|asset|house|home|real estate|pension|retirement|business|divide|split asset)\b/i,
  adoption:      /\b(adopt|guardian|guardianship|foster)\b/i,
  prenup:        /\b(prenup|pre-nup|prenuptial|postnuptial|pre-marital agreement|marriage contract)\b/i,
  dv:            /\b(domestic violence|abuse|abusive|restraining order|protection order|unsafe|dangerous)\b/i,
  mediation:     /\b(mediat|collaborat|negotiat|amicable|settle|out of court|alternative)\b/i,
  consultation:  /\b(book|schedule|arrange|request|consultation|appointment|meet|speak|talk to|call|contact)\b/i,
  cost:          /\b(cost|fee|charge|price|expensive|afford|pay|payment plan|how much)\b/i,
  timeframe:     /\b(how long|duration|time(line)?|when will|how (soon|quickly))\b/i,
  faq:           /\b(faq|frequently asked|common question|question)\b/i,
  hours:         /\b(hours?|open|when (are you|is the office)|office hours?|time|available)\b/i,
  location:      /\b(where|address|location|office|find you|based)\b/i,
  contact:       /\b(contact|email|phone|number|call|reach|get in touch)\b/i,
  human:         /\b(human|person|solicitor|lawyer|attorney|staff|someone|real person|live (person|agent|chat))\b/i,
  thanks:        /\b(thank(s| you)|great|helpful|appreciate|perfect|awesome|brilliant)\b/i,
  urgent:        /\b(urgent|emergency|asap|immediately|right now|danger|at risk|injunction|order of protection)\b/i,
}

// ── Response generator ────────────────────────────────────────────
export function generateResponse(input: string): string {
  const q = input.toLowerCase().trim()

  // ── URGENT / safety first ──
  if (PATTERNS.urgent.test(q) || PATTERNS.dv.test(q)) {
    return `🚨 **If you are in immediate danger, please call 911 immediately.**

For urgent legal protection — including emergency orders of protection — please call us directly:

📞 **${FIRM.phone}**

Our attorneys handle emergency protective order applications and can advise you on immediate steps to ensure your safety. We treat all such matters with the highest priority and complete confidentiality.

[→ Contact the firm](${FIRM.pages.contact})`
  }

  // ── Greetings ──
  if (PATTERNS.greeting.test(q)) {
    return `Hello, and welcome to ${FIRM.shortName}. 👋

I'm here to help you find information about our family law services and guide you to the right next step.

You can ask me about:
- Our **practice areas** and what we handle
- **Booking a consultation** with one of our attorneys
- **Fees and timelines**
- **Frequently asked questions**

How can I help you today?`
  }

  // ── Thank you ──
  if (PATTERNS.thanks.test(q)) {
    return `You're very welcome. I'm glad I could help. 😊

If you have any further questions, or you'd like to arrange a consultation with one of our attorneys, I'm here.

Is there anything else I can assist you with?`
  }

  // ── All services overview ──
  if (PATTERNS.services.test(q) && !PATTERNS.divorce.test(q) && !PATTERNS.custody.test(q) && !PATTERNS.support.test(q)) {
    const list = FIRM.practiceAreas.map(a => `${a.icon} **${a.name}** — ${a.short}`).join('\n')
    return `${FIRM.shortName} offers a comprehensive range of family law services:\n\n${list}\n\n[→ View all practice areas](${FIRM.pages.services})\n\nWould you like more information about any specific area?`
  }

  // ── Divorce ──
  if (PATTERNS.divorce.test(q)) {
    const area = FIRM.practiceAreas.find(a => a.id === 'divorce')!
    return `**${area.name}**

${area.description}

**Common questions:**
- *How long does a divorce take?* Uncontested: 3–6 months. Contested: longer, depending on complexity.
- *How much does it cost?* Varies. We offer a free initial consultation to discuss your circumstances and fees.

> ⚠️ This is general information only. Every situation is unique. We strongly recommend speaking with one of our attorneys for advice specific to your case.

[→ Learn more about our divorce services](${area.link})
[→ Book a free consultation](${FIRM.pages.consultation})`
  }

  // ── Custody ──
  if (PATTERNS.custody.test(q)) {
    const area = FIRM.practiceAreas.find(a => a.id === 'custody')!
    return `**${area.name}**

${area.description}

New York courts decide custody based on the **best interests of the child**, considering:
- Each parent's relationship with the child
- Stability and suitability of each home
- The child's own preferences (depending on age)
- Each parent's ability to support the child's development

> ⚠️ Custody matters are highly fact-specific. Please speak with one of our attorneys before taking any action.

[→ Learn more](${area.link})
[→ Book a consultation](${FIRM.pages.consultation})`
  }

  // ── Support ──
  if (PATTERNS.support.test(q)) {
    const area = FIRM.practiceAreas.find(a => a.id === 'support')!
    return `**${area.name}**

${area.description}

**Key points:**
- Child support in New York is calculated using the **Child Support Standards Act** formula
- Spousal support (maintenance) depends on income, length of marriage and other factors
- Both can be **modified** if circumstances change significantly

> ⚠️ This is general information only and not legal advice specific to your case.

[→ Learn more](${area.link})
[→ Book a consultation](${FIRM.pages.consultation})`
  }

  // ── Property ──
  if (PATTERNS.property.test(q)) {
    const area = FIRM.practiceAreas.find(a => a.id === 'property')!
    return `**${area.name}**

${area.description}

**What counts as marital property?**
Generally, assets and debts acquired during the marriage — including real estate, retirement accounts, businesses and investments — are subject to equitable distribution.

**Separate property** (pre-marital assets, inheritances, gifts) is typically excluded, though the distinction can be complex.

> ⚠️ Property division is complex. We strongly recommend legal advice before making any decisions.

[→ Learn more](${area.link})
[→ Speak with an attorney](${FIRM.pages.consultation})`
  }

  // ── Adoption ──
  if (PATTERNS.adoption.test(q)) {
    const area = FIRM.practiceAreas.find(a => a.id === 'adoption')!
    return `**${area.name}**

${area.description}

We handle:
- **Domestic adoption** proceedings
- **Stepparent adoption**
- **Guardianship** applications
- **Post-adoption** legal matters

[→ Learn more about adoption](${area.link})
[→ Book a consultation](${FIRM.pages.consultation})`
  }

  // ── Prenup ──
  if (PATTERNS.prenup.test(q)) {
    const area = FIRM.practiceAreas.find(a => a.id === 'prenup')!
    return `**${area.name}**

${area.description}

**Key considerations:**
- Both parties should have **independent legal advice**
- Agreements must be entered **voluntarily** and **in writing**
- Must be **fair and reasonable** at the time of signing
- Cannot contain provisions contrary to public policy

> ⚠️ This is general information only. Please consult an attorney before drafting or signing any agreement.

[→ Learn more](${area.link})
[→ Book a consultation](${FIRM.pages.consultation})`
  }

  // ── Mediation ──
  if (PATTERNS.mediation.test(q)) {
    const area = FIRM.practiceAreas.find(a => a.id === 'mediation')!
    return `**${area.name}**

${area.description}

**Benefits of mediation:**
- 🕊️ Less adversarial than courtroom litigation
- 💰 Often more cost-effective
- ⏱️ Usually faster
- 🤝 Preserves co-parenting relationships

[→ Learn about mediation](${area.link})
[→ Speak with an attorney](${FIRM.pages.consultation})`
  }

  // ── Cost / fees ──
  if (PATTERNS.cost.test(q)) {
    return `**Our Fee Structure**

We believe in complete transparency about costs. Here's what you should know:

- We offer a **free 30-minute initial consultation** so you can understand your options before committing
- Fees vary depending on the **complexity** of your matter and whether it is contested
- We offer **flexible payment arrangements** — please ask us about this during your consultation
- We will always provide a **written fee estimate** before you instruct us

We understand legal costs can feel daunting. Our goal is to give you exceptional value and keep you informed at every stage.

📞 **${FIRM.phone}**
[→ Book your free consultation](${FIRM.pages.consultation})`
  }

  // ── Timeframes ──
  if (PATTERNS.timeframe.test(q)) {
    return `**Typical Timelines**

Timelines vary significantly by matter type and complexity:

| Matter | Approximate Duration |
|---|---|
| Uncontested divorce | 3–6 months |
| Contested divorce | 12–24+ months |
| Custody agreement | 2–6 months |
| Contested custody | 6–18+ months |
| Prenuptial agreement | 2–8 weeks |
| Adoption | 6–24 months |
| Order of protection | Emergency: same day |

These are general estimates only. Your attorney will give you a realistic timeline based on your specific situation.

[→ Book a consultation](${FIRM.pages.consultation})`
  }

  // ── FAQs ──
  if (PATTERNS.faq.test(q)) {
    const list = FIRM.faqs.map((f, i) => `**${i + 1}. ${f.q}**\n${f.a}`).join('\n\n---\n\n')
    return `**Frequently Asked Questions**\n\n${list}\n\n[→ See all FAQs on our website](${FIRM.pages.faqs})`
  }

  // ── Office hours ──
  if (PATTERNS.hours.test(q)) {
    const hoursList = FIRM.hours.map(h => `**${h.day}:** ${h.hours}`).join('\n')
    return `**${FIRM.shortName} — Office Hours**\n\n${hoursList}\n\n📞 **${FIRM.phone}**\n📧 ${FIRM.email}\n\nFor urgent matters outside office hours, please call our main number and follow the voicemail instructions.\n\n[→ Contact us](${FIRM.pages.contact})`
  }

  // ── Location / address ──
  if (PATTERNS.location.test(q)) {
    return `**Our Office**

📍 ${FIRM.address}

We are conveniently located in Midtown Manhattan, with easy access via public transit.

**Office Hours:**
${FIRM.hours.map(h => `- ${h.day}: ${h.hours}`).join('\n')}

[→ Get directions](https://maps.google.com/?q=${encodeURIComponent(FIRM.address)})
[→ Contact us](${FIRM.pages.contact})`
  }

  // ── Contact ──
  if (PATTERNS.contact.test(q)) {
    return `**Get in Touch with ${FIRM.shortName}**

📞 **Phone:** ${FIRM.phone}
📧 **Email:** ${FIRM.email}
📍 **Address:** ${FIRM.address}

**Office Hours:**
${FIRM.hours.map(h => `- ${h.day}: ${h.hours}`).join('\n')}

The quickest way to reach us is to call during office hours or complete our online contact form.

[→ Contact form](${FIRM.pages.contact})
[→ Book a consultation](${FIRM.pages.consultation})`
  }

  // ── Book / consultation ──
  if (PATTERNS.consultation.test(q)) {
    return `**Book a Free Consultation**

We offer a **complimentary 30-minute initial consultation** with one of our family law attorneys. During this session:

✅ You can explain your situation confidentially
✅ We will outline your legal options
✅ We will give you an honest assessment
✅ There is absolutely no obligation to proceed

**To book:**
📞 Call us: ${FIRM.phone}
📧 Email: ${FIRM.email}
🖥️ [Online booking form](${FIRM.pages.consultation})

We aim to offer appointments within **2 business days**.`
  }

  // ── Human transfer ──
  if (PATTERNS.human.test(q)) {
    return `**Speak with a Member of Our Team**

Of course — I'll direct you to our team right away.

You can reach us by:

📞 **Phone:** ${FIRM.phone} *(Monday–Friday, 9am–5pm)*
📧 **Email:** ${FIRM.email}
🖥️ **Online:** [Complete our contact form](${FIRM.pages.contact})

Alternatively, [book a free 30-minute consultation](${FIRM.pages.consultation}) directly with one of our attorneys.

We aim to respond to all enquiries within **1 business day**.`
  }

  // ── Default fallback ──
  return `Thank you for your message. I'd be happy to help point you in the right direction.

Here are some things I can assist with:

⚖️ **Our practice areas** — divorce, custody, support, property, adoption, prenups
📅 **Book a consultation** — free 30-minute initial meeting
💬 **FAQs** — common questions about family law
📞 **Contact the firm** — speak with our team directly

> ⚠️ Please note: I provide general information about ${FIRM.shortName} only. I am not a solicitor or attorney and cannot provide legal advice specific to your situation.

Could you tell me a little more about what you're looking for? Or you can [contact our team directly](${FIRM.pages.contact}).`
}

// ── Quick action buttons ──────────────────────────────────────────
export const QUICK_ACTIONS = [
  { id: 'services',      label: 'Our Services',          icon: '⚖️', message: 'What services do you offer?' },
  { id: 'consultation',  label: 'Book a Consultation',   icon: '📅', message: 'I would like to book a consultation.' },
  { id: 'contact',       label: 'Contact the Firm',      icon: '📞', message: 'How do I contact the firm?' },
  { id: 'faqs',          label: 'FAQs',                  icon: '❓', message: 'Can you show me your frequently asked questions?' },
] as const

// ── Greeting message ─────────────────────────────────────────────
export const WELCOME_MESSAGE: Message = {
  id:        'welcome',
  role:      'assistant',
  timestamp: new Date(),
  content:   `Welcome to **${FIRM.name}**. 👋

I'm the firm's virtual assistant. I can help you with:
- Information about our **family law services**
- **Booking a consultation** with one of our attorneys
- General questions about **how we work**

> ⚠️ **Important notice:** I provide general information about our firm only. I am not a solicitor or attorney, and nothing I say constitutes legal advice or creates a solicitor-client relationship. For advice specific to your situation, please speak with one of our attorneys.

How can I help you today?`,
}
