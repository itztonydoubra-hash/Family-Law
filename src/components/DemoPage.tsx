import { Scale, Phone, Mail, MapPin, ChevronRight, Shield, Users, Award } from 'lucide-react'
import { FIRM } from '../config/firm'

// ── A realistic law firm homepage to demonstrate the widget ───────
export default function DemoPage() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── Topbar ── */}
      <div className="bg-navy text-white py-2 px-6 text-xs flex justify-between items-center">
        <span className="opacity-70">Monday – Friday: 9:00 AM – 6:00 PM</span>
        <div className="flex items-center gap-4">
          <a href={`tel:${FIRM.phone.replace(/\D/g,'')}`} className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Phone size={11} /> {FIRM.phone}
          </a>
          <span className="opacity-30">|</span>
          <a href={`mailto:${FIRM.email}`} className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Mail size={11} /> {FIRM.email}
          </a>
        </div>
      </div>

      {/* ── Header ── */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-navy flex items-center justify-center">
              <Scale size={18} color="white" />
            </div>
            <div>
              <div className="font-bold text-navy text-base leading-tight">{FIRM.name}</div>
              <div className="text-gold text-[10px] font-semibold tracking-widest uppercase leading-tight">{FIRM.tagline}</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            {[['About', '/about'], ['Services', '/services'], ['Our Team', '/our-team'], ['Resources', '/resources'], ['Contact', '/contact']].map(([label, href]) => (
              <a key={label} href={href} className="hover:text-navy transition-colors">{label}</a>
            ))}
            <a href={FIRM.pages.consultation}
               className="ml-2 px-5 py-2.5 rounded-lg text-white text-sm font-semibold transition-all hover:-translate-y-0.5"
               style={{ background: 'linear-gradient(135deg, #1a3a5c, #2a5a8c)', boxShadow: '0 4px 16px rgba(26,58,92,0.3)' }}>
              Free Consultation
            </a>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f2540 0%, #1a3a5c 50%, #1e4a74 100%)', minHeight: '560px' }}>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.04]"
             style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        {/* Gold accent */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
             style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', transform: 'translate(30%, -30%)' }} />

        <div className="relative max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6"
                 style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.4)', color: '#c9a84c' }}>
              <Award size={12} /> New York Family Law Since {FIRM.founded}
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
              Compassionate Counsel<br />
              <span style={{ color: '#c9a84c' }}>When It Matters Most</span>
            </h1>

            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
              {FIRM.name} has been protecting families across New York for over 25 years. 
              We guide you through every stage of family law — with clarity, skill and genuine care.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href={FIRM.pages.consultation}
                 className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-semibold transition-all hover:-translate-y-0.5"
                 style={{ background: 'linear-gradient(135deg, #c9a84c, #a07830)', boxShadow: '0 4px 20px rgba(201,168,76,0.4)' }}>
                Book Free Consultation <ChevronRight size={16} />
              </a>
              <a href={`tel:${FIRM.phone.replace(/\D/g,'')}`}
                 className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all"
                 style={{ border: '2px solid rgba(255,255,255,0.3)', color: 'white' }}>
                <Phone size={15} /> {FIRM.phone}
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-5 mt-8 pt-7 border-t border-white/10">
              {[['25+', 'Years Experience'], ['1,200+', 'Families Helped'], ['4.9★', 'Client Rating']].map(([n, l]) => (
                <div key={l} className="text-center">
                  <div className="text-2xl font-bold text-white">{n}</div>
                  <div className="text-white/50 text-xs mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right card */}
          <div className="bg-white/8 backdrop-blur-sm rounded-2xl p-7 border border-white/15">
            <h2 className="text-white font-bold text-xl mb-5">Our Practice Areas</h2>
            <div className="space-y-3">
              {FIRM.practiceAreas.slice(0, 6).map(area => (
                <a key={area.id} href={area.link}
                   className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group"
                   style={{ background: 'rgba(255,255,255,0.05)' }}
                   onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.10)')}
                   onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}>
                  <span className="text-xl">{area.icon}</span>
                  <span className="text-white font-medium text-sm flex-1">{area.name}</span>
                  <ChevronRight size={14} className="text-white/40 group-hover:text-gold transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Why choose us ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-xs font-bold tracking-widest uppercase text-gold mb-3">Why Choose Us</div>
            <h2 className="text-3xl font-bold text-navy">The {FIRM.shortName} Difference</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Client Confidentiality', desc: 'Everything you share with us is protected by attorney-client privilege. Your privacy is paramount.' },
              { icon: Users, title: 'Experienced Team', desc: 'Our attorneys bring decades of combined family law experience and a genuine commitment to your outcome.' },
              { icon: Award, title: 'Transparent Fees', desc: 'No surprises. We provide clear fee estimates upfront and keep you informed of costs throughout your matter.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                     style={{ background: 'rgba(26,58,92,0.08)' }}>
                  <Icon size={22} color="#1a3a5c" />
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Widget demo notice ── */}
      <section className="py-10" style={{ background: 'linear-gradient(135deg, #1a3a5c, #0f2540)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-2 text-gold text-sm font-semibold mb-3">
            🤖 Chatbot Widget Demo
          </div>
          <h2 className="text-white text-2xl font-bold mb-3">
            See the AI Legal Assistant in Action
          </h2>
          <p className="text-white/60 text-sm max-w-xl mx-auto">
            Click the <strong className="text-white">chat button</strong> in the bottom-right corner to open the widget.
            Try asking about services, booking a consultation, or office hours.
          </p>
        </div>
      </section>

      {/* ── Contact section ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-gold mb-3">Get in Touch</div>
              <h2 className="text-3xl font-bold text-navy mb-4">Ready to Take the First Step?</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We offer a free 30-minute initial consultation so you can understand your options before making any decisions. There is no obligation and everything you share is completely confidential.
              </p>
              <div className="space-y-3">
                {[
                  { icon: Phone, label: 'Phone', value: FIRM.phone },
                  { icon: Mail,  label: 'Email', value: FIRM.email },
                  { icon: MapPin,label: 'Office', value: FIRM.address },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                         style={{ background: 'rgba(26,58,92,0.07)' }}>
                      <Icon size={16} color="#1a3a5c" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{label}</div>
                      <div className="text-navy font-medium text-sm mt-0.5">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <h3 className="font-bold text-navy text-xl mb-5">Office Hours</h3>
              {FIRM.hours.map(h => (
                <div key={h.day} className="flex justify-between py-2.5 border-b border-gray-100 last:border-0">
                  <span className="text-gray-600 text-sm font-medium">{h.day}</span>
                  <span className="text-navy font-semibold text-sm">{h.hours}</span>
                </div>
              ))}
              <a href={FIRM.pages.consultation}
                 className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold text-sm transition-all"
                 style={{ background: 'linear-gradient(135deg, #1a3a5c, #2a5a8c)' }}>
                Book a Free Consultation <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: '#080f19' }} className="text-white py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center">
              <Scale size={16} color="white" />
            </div>
            <span className="font-bold text-sm">{FIRM.name}</span>
          </div>
          <p className="text-white/40 text-xs text-center">
            © {new Date().getFullYear()} {FIRM.name}. This website is for informational purposes only and does not constitute legal advice. No attorney-client relationship is created by use of this website.
          </p>
          <div className="flex gap-4 text-xs text-white/40">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/disclaimer" className="hover:text-white transition-colors">Disclaimer</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
