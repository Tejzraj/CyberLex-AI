import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import ChatbotPage from './pages/ChatbotPage'
import EvidencePage from './pages/EvidencePage'
import LegalDocsPage from './pages/LegalDocsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import LoginPage from './pages/LoginPage'
import AdminPage from './pages/AdminPage'

function App() {
  return (
    <div className="min-h-screen bg-hero-gradient">
      <Navbar />
      <div className="mx-auto flex max-w-[1600px] flex-col lg:flex-row gap-6 px-6 py-8">
        <Sidebar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={window.location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="glass-card p-6"
            >
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/chat" element={<ChatbotPage />} />
                <Route path="/evidence" element={<EvidencePage />} />
                <Route path="/legal" element={<LegalDocsPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/admin" element={<AdminPage />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default App
