'use client'

import { useState } from 'react'
import Dashboard from '@/components/Dashboard'
import URLAnalyzer from '@/components/URLAnalyzer'
import MetaTagChecker from '@/components/MetaTagChecker'
import KeywordAnalyzer from '@/components/KeywordAnalyzer'
import TechnicalAudit from '@/components/TechnicalAudit'
import { Search, BarChart3, Tag, Key, Settings } from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'url-analyzer', name: 'Análisis de URL', icon: Search },
    { id: 'meta-tags', name: 'Meta Tags', icon: Tag },
    { id: 'keywords', name: 'Palabras Clave', icon: Key },
    { id: 'audit', name: 'Auditoría Técnica', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold gradient-text">SEO Analyzer Pro</h1>
              <p className="text-gray-300 mt-2">Herramienta profesional de análisis SEO</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 bg-green-500/20 px-4 py-2 rounded-full border border-green-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm font-medium">Sistema Activo</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-white border-b-2 border-purple-500 bg-purple-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fade-in">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'url-analyzer' && <URLAnalyzer />}
          {activeTab === 'meta-tags' && <MetaTagChecker />}
          {activeTab === 'keywords' && <KeywordAnalyzer />}
          {activeTab === 'audit' && <TechnicalAudit />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/30 backdrop-blur-lg border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-400">
            SEO Analyzer Pro - Optimiza tu presencia en línea
          </p>
        </div>
      </footer>
    </div>
  )
}
