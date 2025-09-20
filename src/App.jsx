import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Header from './components/layout/Header'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import ProjectDetail from './pages/ProjectDetail'
import Analytics from './pages/Analytics'
import Experiments from './pages/Experiments'
import Reports from './pages/Reports'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/experiments" element={<Experiments />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App