import { useState, useRef, useEffect, useCallback } from 'react'
import { MessageSquare, X, Send, ChevronDown, AlertTriangle, Scale, Phone, Calendar, ExternalLink } from 'lucide-react'
import { FIRM } from '../config/firm'
import {
  Message, QUICK_ACTIONS, WELCOME_MESSAGE, generateResponse
} from '../lib/chatBrain'

// ── Markdown-ish renderer (no dependency) ────────────────────────
function RenderMessage({ content }: { content: string }) {
  const lines = content.split('\n')
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {lines.map((line, i) => {
        // Horizontal rule
        if (line.trim() === '---') return <hr key={i} className="border-navy-100 my-1" />
        // Headers
        if (line.startsWith('**') && line.endsWith('**') && !line.slice(2,-2).includes('**')) {
          return <p key={i} className="font-bold text-navy-900">{line.slice(2,-2)}</p>
        }
        // Table row
        if (line.startsWith('|') && line.endsWith('|')) {
          if (line.includes('---')) return null
          const cells = line.split('|').filter(c => c.trim())
          return (
            <div key={i} className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cells.length}, 1fr)` }}>
              {cells.map((cell, j) => (
                <span key={j} className="text-xs bg-navy-50 px-2 py-1 rounded text-navy-700 font-medium">{cell.trim()}</span>
              ))}
            </div>
          )
        }
        // Empty
        if (!line.trim()) return <div key={i} className="h-1" />
        // Links [text](url)
        const emojiCheck = /^[🚨⚠️✅📞📧🖥️📍⚖️📅❓❤️🤝🕊️💰⏱️💼🏠📋🛡️]/
        const isEmoji = emojiCheck.test(line.trim())

        // Process inline formatting
        const processedContent: React.ReactNode[] = []
        let remaining = line
        let key = 0

        while (remaining.length > 0) {
          const linkIdx = remaining.search(/\[([^\]]+)\]\(([^)]+)\)/)
          const boldIdx = remaining.search(/\*\*([^*]+)\*\*/)

          if (linkIdx === -1 && boldIdx === -1) {
            processedContent.push(<span key={key++}>{remaining}</span>)
            break
          }

          if (linkIdx !== -1 && (boldIdx === -1 || linkIdx <= boldIdx)) {
            const beforeLink = remaining.slice(0, linkIdx)
            const lm = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/)
            if (!lm) { processedContent.push(<span key={key++}>{remaining}</span>); break }
            if (beforeLink) processedContent.push(<span key={key++}>{beforeLink}</span>)
            processedContent.push(
              <a key={key++} href={lm[2]}
                className="text-blue-600 underline hover:text-blue-800 inline-flex items-center gap-0.5"
                target={lm[2].startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer">
                {lm[1]}
                {lm[2].startsWith('http') && <ExternalLink size={10} />}
              </a>
            )
            remaining = remaining.slice(linkIdx + lm[0].length)
          } else if (boldIdx !== -1) {
            const beforeBold = remaining.slice(0, boldIdx)
            const bm = remaining.match(/\*\*([^*]+)\*\*/)
            if (!bm) { processedContent.push(<span key={key++}>{remaining}</span>); break }
            if (beforeBold) processedContent.push(<span key={key++}>{beforeBold}</span>)
            processedContent.push(<strong key={key++} className="font-semibold text-navy-900">{bm[1]}</strong>)
            remaining = remaining.slice(boldIdx + bm[0].length)
          } else {
            processedContent.push(<span key={key++}>{remaining}</span>)
            break
          }
        }

        // Warning / info blocks
        if (line.includes('⚠️')) {
          return (
            <div key={i} className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex gap-2 mt-2">
              <AlertTriangle size={14} className="text-amber-500 mt-0.5 flex-shrink-0" />
              <p className="text-amber-800 text-xs leading-relaxed">{processedContent}</p>
            </div>
          )
        }

        return (
          <p key={i} className={`${isEmoji ? 'flex items-start gap-1' : ''} text-gray-700`}>
            {processedContent}
          </p>
        )
      })}
    </div>
  )
}

// ── Typing indicator ──────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5 mb-3">
      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
           style={{ background: 'linear-gradient(135deg, #1a3a5c, #2a5a8c)' }}>
        <Scale size={14} color="white" />
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm">
        <div className="flex gap-1 items-center h-4">
          {[0, 1, 2].map(i => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-navy-400 animate-typing"
                 style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Main widget ───────────────────────────────────────────────────
export default function ChatWidget() {
  const [isOpen,     setIsOpen]     = useState(false)
  const [minimised,  setMinimised]  = useState(false)
  const [messages,   setMessages]   = useState<Message[]>([WELCOME_MESSAGE])
  const [input,      setInput]      = useState('')
  const [isTyping,   setIsTyping]   = useState(false)
  const [showQuick,  setShowQuick]  = useState(true)
  const [unread,     setUnread]     = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef       = useRef<HTMLInputElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => { if (isOpen) scrollToBottom() }, [messages, isTyping, isOpen, scrollToBottom])
  useEffect(() => {
    if (isOpen) {
      setUnread(0)
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  const addMessage = useCallback((role: 'user' | 'assistant', content: string) => {
    const msg: Message = {
      id:        Date.now().toString() + Math.random(),
      role,
      content,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, msg])
    if (role === 'assistant' && !isOpen) setUnread(u => u + 1)
    return msg
  }, [isOpen])

  const handleSend = useCallback((text?: string) => {
    const msg = (text ?? input).trim()
    if (!msg) return
    setInput('')
    setShowQuick(false)
    addMessage('user', msg)
    setIsTyping(true)

    // Simulate realistic typing delay (600ms–1400ms)
    const delay = 600 + Math.min(msg.length * 15, 800)
    setTimeout(() => {
      setIsTyping(false)
      const response = generateResponse(msg)
      addMessage('assistant', response)
    }, delay)
  }, [input, addMessage])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatTime = (d: Date) =>
    d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <>
      {/* ── Floating trigger button ── */}
      <button
        onClick={() => { setIsOpen(true); setMinimised(false) }}
        className={`fixed bottom-6 right-6 z-[9998] group transition-all duration-300 ${
          isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
        }`}
        aria-label="Open legal assistant chat"
        style={{ filter: 'drop-shadow(0 8px 24px rgba(26,58,92,0.35))' }}
      >
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full animate-ping opacity-20"
             style={{ background: '#1a3a5c' }} />
        {/* Button */}
        <div className="relative w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
             style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #2a5a8c 100%)' }}>
          <MessageSquare size={26} color="white" />
          {/* Badge */}
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-in">
              {unread}
            </span>
          )}
        </div>
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-navy-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          Ask our legal assistant
          <div className="absolute top-full right-4 border-4 border-transparent border-t-navy-900" />
        </div>
      </button>

      {/* ── Chat panel ── */}
      {isOpen && (
        <div
          className={`fixed z-[9999] bottom-6 right-6 w-[380px] max-w-[calc(100vw-24px)] flex flex-col
                      rounded-2xl overflow-hidden shadow-2xl animate-slide-up
                      border border-navy-100`}
          style={{
            height:     minimised ? 'auto' : 'min(600px, calc(100vh - 48px))',
            background: '#ffffff',
            boxShadow:  '0 24px 80px rgba(26,58,92,0.25), 0 4px 20px rgba(0,0,0,0.08)',
          }}
          role="dialog"
          aria-label={`${FIRM.name} virtual assistant`}
          aria-modal="true"
        >
          {/* ── HEADER ── */}
          <div
            className="flex items-center justify-between px-4 py-3.5 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #1a3a5c 0%, #0f2540 100%)' }}
          >
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="w-9 h-9 rounded-full border-2 border-white/20 flex items-center justify-center flex-shrink-0"
                   style={{ background: 'rgba(255,255,255,0.12)' }}>
                <Scale size={18} color="white" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm leading-tight">{FIRM.shortName}</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-soft" />
                  <span className="text-white/60 text-xs">Legal Assistant · Online</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Phone quick-link */}
              <a href={`tel:${FIRM.phone.replace(/\D/g,'')}`}
                 className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                 title={`Call ${FIRM.phone}`} aria-label="Call the firm">
                <Phone size={16} />
              </a>
              {/* Minimise */}
              <button onClick={() => setMinimised(m => !m)}
                className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label={minimised ? 'Expand' : 'Minimise'}>
                <ChevronDown size={16} className={`transition-transform duration-200 ${minimised ? 'rotate-180' : ''}`} />
              </button>
              {/* Close */}
              <button onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close chat">
                <X size={16} />
              </button>
            </div>
          </div>

          {/* ── DISCLAIMER BANNER ── */}
          {!minimised && (
            <div className="flex items-start gap-2 px-4 py-2.5 bg-amber-50 border-b border-amber-100 flex-shrink-0">
              <AlertTriangle size={13} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-amber-700 text-[11px] leading-snug">
                General information only — not legal advice. No solicitor-client relationship is created.
              </p>
            </div>
          )}

          {/* ── MESSAGES ── */}
          {!minimised && (
            <div className="flex-1 overflow-y-auto p-4 space-y-1 min-h-0"
                 style={{ background: '#f8fafc' }}>
              {messages.map((msg) => (
                <div key={msg.id}
                     className={`flex items-end gap-2.5 mb-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  {/* Avatar */}
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 self-end"
                         style={{ background: 'linear-gradient(135deg, #1a3a5c, #2a5a8c)' }}>
                      <Scale size={13} color="white" />
                    </div>
                  )}

                  <div className={`max-w-[88%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                    <div className={`px-4 py-3 rounded-2xl shadow-sm ${
                      msg.role === 'user'
                        ? 'rounded-br-sm text-white text-sm'
                        : 'rounded-bl-sm bg-white border border-gray-100'
                    }`}
                    style={msg.role === 'user'
                      ? { background: 'linear-gradient(135deg, #1a3a5c, #2a5a8c)' }
                      : {}}>
                      {msg.role === 'user'
                        ? <p className="text-sm leading-relaxed">{msg.content}</p>
                        : <RenderMessage content={msg.content} />
                      }
                    </div>
                    <span className="text-[10px] text-gray-400 px-1">{formatTime(msg.timestamp)}</span>
                  </div>
                </div>
              ))}

              {isTyping && <TypingIndicator />}

              {/* Quick action chips — shown on initial load */}
              {showQuick && messages.length <= 1 && !isTyping && (
                <div className="pt-2">
                  <p className="text-xs text-gray-400 mb-2 font-medium">Quick actions:</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_ACTIONS.map(action => (
                      <button
                        key={action.id}
                        onClick={() => handleSend(action.message)}
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl
                                   border border-navy-200 text-navy-700 bg-white
                                   hover:bg-navy-50 hover:border-navy-400
                                   transition-all duration-200 shadow-sm"
                      >
                        <span>{action.icon}</span>
                        {action.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}

          {/* ── INPUT ── */}
          {!minimised && (
            <div className="flex-shrink-0 border-t border-gray-100 p-3 bg-white">
              {/* Consultation CTA strip */}
              <div className="flex items-center justify-between mb-2 px-1">
                <a href={FIRM.pages.consultation}
                   className="flex items-center gap-1.5 text-[11px] text-navy-600 hover:text-navy-800 font-semibold transition-colors">
                  <Calendar size={12} />
                  Book a free consultation
                </a>
                <a href={`tel:${FIRM.phone.replace(/\D/g,'')}`}
                   className="flex items-center gap-1.5 text-[11px] text-navy-600 hover:text-navy-800 font-semibold transition-colors">
                  <Phone size={12} />
                  {FIRM.phone}
                </a>
              </div>

              {/* Input row */}
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl border border-gray-200 px-3.5 py-2.5
                              focus-within:border-navy-400 focus-within:bg-white transition-all">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask a question..."
                  className="flex-1 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 outline-none"
                  aria-label="Type your message"
                  maxLength={500}
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200
                             disabled:opacity-30 disabled:cursor-not-allowed"
                  style={{ background: input.trim() && !isTyping ? 'linear-gradient(135deg, #1a3a5c, #2a5a8c)' : '#e2e8f0' }}
                  aria-label="Send message"
                >
                  <Send size={14} color={input.trim() && !isTyping ? 'white' : '#94a3b8'} />
                </button>
              </div>

              <p className="text-[10px] text-gray-400 text-center mt-2">
                Powered by {FIRM.shortName} · AI Assistant
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── Keyframes (injected) ── */}
      <style>{`
        @keyframes typing {
          0%, 100% { opacity: 0.3; transform: translateY(0); }
          50%       { opacity: 1;   transform: translateY(-3px); }
        }
        .animate-typing { animation: typing 1.2s ease-in-out infinite; }
        .animate-pulse-soft { animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
      `}</style>
    </>
  )
}
