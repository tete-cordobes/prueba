'use client'

import React, { useState } from 'react'
import Card from './Card'
import Button from './Button'
import ProgressBar from './ProgressBar'
import { Settings, CheckCircle, XCircle, AlertTriangle, Zap, Shield, Globe, Smartphone } from 'lucide-react'

interface AuditItem {
  category: string
  name: string
  status: 'pass' | 'warning' | 'fail'
  description: string
  impact: 'high' | 'medium' | 'low'
}

export default function TechnicalAudit() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [audited, setAudited] = useState(false)
  const [score, setScore] = useState(0)
  const [results, setResults] = useState<AuditItem[]>([])

  const runAudit = () => {
    if (!url) return

    setLoading(true)

    // Simulación de auditoría (en producción esto haría llamadas reales)
    setTimeout(() => {
      const mockResults: AuditItem[] = [
        // Performance
        { category: 'Rendimiento', name: 'Tiempo de carga', status: 'pass', description: 'La página carga en menos de 2 segundos', impact: 'high' },
        { category: 'Rendimiento', name: 'First Contentful Paint', status: 'pass', description: 'FCP en 1.2s (excelente)', impact: 'high' },
        { category: 'Rendimiento', name: 'Largest Contentful Paint', status: 'warning', description: 'LCP en 2.8s (mejorable)', impact: 'high' },
        { category: 'Rendimiento', name: 'Cumulative Layout Shift', status: 'pass', description: 'CLS de 0.05 (excelente)', impact: 'medium' },
        { category: 'Rendimiento', name: 'Total Blocking Time', status: 'warning', description: 'TBT de 350ms (mejorable)', impact: 'medium' },
        { category: 'Rendimiento', name: 'Compresión GZIP/Brotli', status: 'pass', description: 'Compresión habilitada', impact: 'medium' },

        // SEO On-Page
        { category: 'SEO On-Page', name: 'Etiqueta Title', status: 'pass', description: 'Título optimizado presente', impact: 'high' },
        { category: 'SEO On-Page', name: 'Meta Description', status: 'pass', description: 'Meta descripción presente y optimizada', impact: 'high' },
        { category: 'SEO On-Page', name: 'Etiquetas H1', status: 'fail', description: 'Múltiples H1 detectadas (usar solo una)', impact: 'high' },
        { category: 'SEO On-Page', name: 'Estructura de headings', status: 'pass', description: 'Jerarquía de encabezados correcta', impact: 'medium' },
        { category: 'SEO On-Page', name: 'Atributos alt en imágenes', status: 'warning', description: '15 imágenes sin alt text', impact: 'medium' },
        { category: 'SEO On-Page', name: 'Canonical URL', status: 'pass', description: 'URL canónica correctamente configurada', impact: 'high' },

        // Seguridad
        { category: 'Seguridad', name: 'HTTPS habilitado', status: 'pass', description: 'Sitio servido mediante HTTPS', impact: 'high' },
        { category: 'Seguridad', name: 'Certificado SSL válido', status: 'pass', description: 'Certificado SSL válido y actualizado', impact: 'high' },
        { category: 'Seguridad', name: 'Mixed content', status: 'pass', description: 'Sin contenido mixto HTTP/HTTPS', impact: 'medium' },
        { category: 'Seguridad', name: 'Encabezados de seguridad', status: 'warning', description: 'Faltan algunos encabezados de seguridad', impact: 'medium' },

        // Mobile
        { category: 'Mobile', name: 'Responsive design', status: 'pass', description: 'Sitio optimizado para móviles', impact: 'high' },
        { category: 'Mobile', name: 'Meta viewport', status: 'pass', description: 'Meta viewport configurado correctamente', impact: 'high' },
        { category: 'Mobile', name: 'Tamaño de fuente legible', status: 'pass', description: 'Texto legible en dispositivos móviles', impact: 'medium' },
        { category: 'Mobile', name: 'Elementos táctiles espaciados', status: 'warning', description: 'Algunos botones muy juntos', impact: 'low' },

        // Indexabilidad
        { category: 'Indexabilidad', name: 'Archivo robots.txt', status: 'pass', description: 'robots.txt presente y válido', impact: 'high' },
        { category: 'Indexabilidad', name: 'Sitemap XML', status: 'pass', description: 'Sitemap.xml presente y accesible', impact: 'high' },
        { category: 'Indexabilidad', name: 'Meta robots', status: 'pass', description: 'Sin directivas noindex indeseadas', impact: 'high' },
        { category: 'Indexabilidad', name: 'Estructura de URLs', status: 'pass', description: 'URLs amigables y descriptivas', impact: 'medium' },
      ]

      const passCount = mockResults.filter(r => r.status === 'pass').length
      const calculatedScore = Math.round((passCount / mockResults.length) * 100)

      setResults(mockResults)
      setScore(calculatedScore)
      setAudited(true)
      setLoading(false)
    }, 3000)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-400" />
      case 'fail':
        return <XCircle className="w-5 h-5 text-red-400" />
      default:
        return null
    }
  }

  const getImpactBadge = (impact: string) => {
    const colors = {
      high: 'bg-red-500/20 text-red-400 border-red-500/30',
      medium: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    }
    return (
      <span className={`px-2 py-1 rounded text-xs border ${colors[impact as keyof typeof colors]}`}>
        Impacto {impact === 'high' ? 'Alto' : impact === 'medium' ? 'Medio' : 'Bajo'}
      </span>
    )
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Rendimiento':
        return <Zap className="w-5 h-5 text-yellow-400" />
      case 'SEO On-Page':
        return <Settings className="w-5 h-5 text-purple-400" />
      case 'Seguridad':
        return <Shield className="w-5 h-5 text-green-400" />
      case 'Mobile':
        return <Smartphone className="w-5 h-5 text-blue-400" />
      case 'Indexabilidad':
        return <Globe className="w-5 h-5 text-indigo-400" />
      default:
        return <Settings className="w-5 h-5 text-gray-400" />
    }
  }

  const groupedResults = results.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, AuditItem[]>)

  const getCategoryScore = (items: AuditItem[]) => {
    const passed = items.filter(i => i.status === 'pass').length
    return Math.round((passed / items.length) * 100)
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center">
          <Settings className="w-6 h-6 mr-2 text-purple-400" />
          Auditoría Técnica SEO
        </h2>
        <p className="text-gray-400 mb-6">
          Realiza una auditoría técnica completa de tu sitio web
        </p>
        <div className="flex gap-4">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://ejemplo.com"
            className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            onKeyPress={(e) => e.key === 'Enter' && runAudit()}
          />
          <Button onClick={runAudit} disabled={loading || !url} size="lg">
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Auditando...
              </>
            ) : (
              <>
                <Settings className="w-5 h-5 mr-2" />
                Auditar
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Score Overview */}
      {audited && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <div className={`text-6xl font-bold mb-2 ${
                score >= 80 ? 'text-green-400' :
                score >= 60 ? 'text-orange-400' :
                'text-red-400'
              }`}>
                {score}
              </div>
              <p className="text-gray-400">Puntuación General</p>
            </Card>
            <Card className="text-center">
              <div className="text-6xl font-bold mb-2 text-green-400">
                {results.filter(r => r.status === 'pass').length}
              </div>
              <p className="text-gray-400">Pruebas Pasadas</p>
            </Card>
            <Card className="text-center">
              <div className="text-6xl font-bold mb-2 text-orange-400">
                {results.filter(r => r.status === 'warning').length}
              </div>
              <p className="text-gray-400">Advertencias</p>
            </Card>
            <Card className="text-center">
              <div className="text-6xl font-bold mb-2 text-red-400">
                {results.filter(r => r.status === 'fail').length}
              </div>
              <p className="text-gray-400">Errores Críticos</p>
            </Card>
          </div>

          {/* Category Results */}
          <div className="space-y-6">
            {Object.entries(groupedResults).map(([category, items]) => (
              <Card key={category}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white flex items-center">
                    {getCategoryIcon(category)}
                    <span className="ml-2">{category}</span>
                  </h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">
                      {getCategoryScore(items)}%
                    </div>
                    <div className="text-gray-400 text-sm">
                      {items.filter(i => i.status === 'pass').length}/{items.length} pasadas
                    </div>
                  </div>
                </div>
                <ProgressBar
                  value={getCategoryScore(items)}
                  color={getCategoryScore(items) >= 80 ? 'green' : getCategoryScore(items) >= 60 ? 'orange' : 'red'}
                  showLabel={false}
                />
                <div className="mt-6 space-y-3">
                  {items.map((item, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        item.status === 'pass'
                          ? 'bg-green-500/10 border-green-500/30'
                          : item.status === 'warning'
                          ? 'bg-orange-500/10 border-orange-500/30'
                          : 'bg-red-500/10 border-red-500/30'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3 flex-1">
                          {getStatusIcon(item.status)}
                          <div className="flex-1">
                            <h4 className="text-white font-medium">{item.name}</h4>
                            <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                          </div>
                        </div>
                        {getImpactBadge(item.impact)}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Recommendations */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Recomendaciones Prioritarias</h3>
            <div className="space-y-4">
              {results
                .filter(r => r.status !== 'pass' && r.impact === 'high')
                .map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{item.category}: {item.name}</h4>
                      <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              {results.filter(r => r.status !== 'pass' && r.impact === 'high').length === 0 && (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <p className="text-white text-lg font-medium">¡No hay problemas críticos!</p>
                  <p className="text-gray-400 mt-2">Tu sitio tiene una excelente configuración técnica SEO</p>
                </div>
              )}
            </div>
          </Card>
        </>
      )}
    </div>
  )
}
