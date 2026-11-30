import ChatWidget from './components/ChatWidget'
import DemoPage from './components/DemoPage'

export default function App() {
  return (
    <>
      {/* Demo page — replace with your firm's actual website */}
      <DemoPage />

      {/* ═══════════════════════════════════════════════════════════
          THE CHATBOT WIDGET
          This is the only thing you need to add to any existing site.
          Everything else on this page is just the demo.
         ═══════════════════════════════════════════════════════════ */}
      <ChatWidget />
    </>
  )
}
