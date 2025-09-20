import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, BarChart3, Users, Beaker, FileText, Home } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Experiments', href: '/experiments', icon: Beaker },
  { name: 'Reports', href: '/reports', icon: FileText },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isAuthenticated, user } = useApp()
  const location = useLocation()

  const isLandingPage = location.pathname === '/'

  if (isLandingPage) {
    return (
      <header className="bg-bg/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
        <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-text-primary">StratifyAI</span>
          </Link>
          
          <div className="hidden lg:flex lg:gap-x-8">
            <a href="#features" className="text-text-secondary hover:text-text-primary transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-text-secondary hover:text-text-primary transition-colors">
              Pricing
            </a>
            <a href="#about" className="text-text-secondary hover:text-text-primary transition-colors">
              About
            </a>
          </div>

          <div className="hidden lg:flex lg:items-center lg:gap-x-4">
            <Link to="/dashboard" className="text-text-secondary hover:text-text-primary transition-colors">
              Sign in
            </Link>
            <Link 
              to="/dashboard" 
              className="gradient-bg px-4 py-2 rounded-md text-white font-medium hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-text-primary" />
            ) : (
              <Menu className="h-6 w-6 text-text-primary" />
            )}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-bg-surface border-t border-gray-800">
            <div className="px-6 py-4 space-y-3">
              <a href="#features" className="block text-text-secondary hover:text-text-primary">
                Features
              </a>
              <a href="#pricing" className="block text-text-secondary hover:text-text-primary">
                Pricing
              </a>
              <a href="#about" className="block text-text-secondary hover:text-text-primary">
                About
              </a>
              <div className="border-t border-gray-700 pt-3 space-y-3">
                <Link to="/dashboard" className="block text-text-secondary hover:text-text-primary">
                  Sign in
                </Link>
                <Link 
                  to="/dashboard" 
                  className="block gradient-bg px-4 py-2 rounded-md text-white font-medium text-center"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <header className="bg-bg-surface border-b border-gray-800 sticky top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8 h-16">
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-text-primary">StratifyAI</span>
        </Link>
        
        <div className="hidden md:flex md:gap-x-6">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary/20 text-primary' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-gray-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-text-primary">{user?.name}</span>
          </div>
          
          <button
            type="button"
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-6 w-6 text-text-primary" />
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-bg border-t border-gray-800">
          <div className="px-6 py-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-primary/20 text-primary' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-gray-800'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}