'use client'

import React, { useState } from 'react'
import Card from './Card'
import Button from './Button'
import ProgressBar from './ProgressBar'
import { Search, ExternalLink, CheckCircle, XCircle, AlertTriangle, Link as LinkIcon, Image, FileText } from 'lucide-react'

interface AnalysisResult {
  url: string
  title: string
  description: string
  score: number
  loadTime: number
  wordCount: number
  images: number
  links: {
    internal: number
    external: number
  }
  issues: Array<{
    type: 'error' | 'warning' | 'success'
    message: string
  }>
  headers: {
    h1: number
    h2: number
    h3: number
  }
}

export default function URLAnalyzer() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const analyzeURL = async () => {
    if (!url) return

    setLoading(true)

    // Simulación de análisis (en producción esto haría una llamada a la API)
    setTimeout(() => {
      const mockResult: AnalysisResult = {
        url,
        title: 'Título de ejemplo de la página',
        description: 'Esta es una descripción de ejemplo que muestra cómo se vería el meta description de la página analizada.',
        score: 78,
        loadTime: 1.8,
        wordCount: 1245,
        images: 24,
        links: {
          internal: 45,
          external: 12,
        },
        issues: [
          { type: 'success', message: 'Título SEO optimizado (60 caracteres)' },
          { type: 'success', message: 'Meta descripción presente (155 caracteres)' },
          { type: 'warning', message: '8 imágenes sin atributo alt' },
          { type: 'warning', message: 'Tiempo de carga superior a 1.5s' },
          { type: 'error', message: 'Múltiples etiquetas H1 detectadas' },
          { type: 'success', message: 'HTTPS habilitado' },
          { type: 'warning', message: '3 enlaces externos sin nofollow' },
          { type: 'success', message: 'Sitemap.xml encontrado' },
        ],
        headers: {
          h1: 2,
          h2: 8,
          h3: 15,
        },
      }
      setResult(mockResult)
      setLoading(false)
    }, 2000)
  }

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <XCircle className="w-5 h-5 text-red-400" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-400" />
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />
      default:
        return null
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'green'
    if (score >= 60) return 'orange'
    return 'red'
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Buscador */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
          <Search className="w-6 h-6 mr-2 text-purple-400" />
          Analizar URL
        </h2>
        <p className="text-gray-400 mb-6">
          Ingresa la URL de cualquier página web para obtener un análisis SEO completo
        </p>
        <div className="flex gap-4">
          <div className="flex-1">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://ejemplo.com/pagina"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              onKeyPress={(e) => e.key === 'Enter' && analyzeURL()}
            />
          </div>
          <Button onClick={analyzeURL} disabled={loading || !url} size="lg">
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Analizando...
              </>
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Analizar
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Resultados */}
      {result && (
        <>
          {/* Score General */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">Puntuación SEO</h3>
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 flex items-center text-sm"
                >
                  {result.url}
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
              <div className="text-center">
                <div className={`text-6xl font-bold ${
                  result.score >= 80 ? 'text-green-400' :
                  result.score >= 60 ? 'text-orange-400' : 'text-red-400'
                }`}>
                  {result.score}
                </div>
                <div className="text-gray-400 text-sm mt-1">de 100</div>
              </div>
            </div>
            <ProgressBar
              value={result.score}
              color={getScoreColor(result.score)}
              showLabel={false}
            />
          </Card>

          {/* Información de la Página */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-purple-400" />
                Información de la Página
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm">Título</label>
                  <p className="text-white mt-1">{result.title}</p>
                  <p className="text-gray-500 text-xs mt-1">{result.title.length} caracteres</p>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Meta Descripción</label>
                  <p className="text-white mt-1">{result.description}</p>
                  <p className="text-gray-500 text-xs mt-1">{result.description.length} caracteres</p>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <LinkIcon className="w-5 h-5 mr-2 text-purple-400" />
                Estadísticas
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Palabras</p>
                  <p className="text-2xl font-bold text-white mt-1">{result.wordCount.toLocaleString()}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Imágenes</p>
                  <p className="text-2xl font-bold text-white mt-1">{result.images}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Enlaces Internos</p>
                  <p className="text-2xl font-bold text-white mt-1">{result.links.internal}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Enlaces Externos</p>
                  <p className="text-2xl font-bold text-white mt-1">{result.links.external}</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Tiempo de Carga</p>
                  <p className="text-2xl font-bold text-white mt-1">{result.loadTime}s</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Headers H1</p>
                  <p className="text-2xl font-bold text-white mt-1">{result.headers.h1}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Problemas y Recomendaciones */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Análisis Detallado</h3>
            <div className="space-y-3">
              {result.issues.map((issue, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-3 p-4 rounded-lg ${
                    issue.type === 'error'
                      ? 'bg-red-500/10 border border-red-500/30'
                      : issue.type === 'warning'
                      ? 'bg-orange-500/10 border border-orange-500/30'
                      : 'bg-green-500/10 border border-green-500/30'
                  }`}
                >
                  {getIssueIcon(issue.type)}
                  <p className="text-white flex-1">{issue.message}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Estructura de Headers */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Estructura de Encabezados</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">H1 - Títulos Principales</span>
                  <span className="text-white font-medium">{result.headers.h1}</span>
                </div>
                <ProgressBar value={result.headers.h1 === 1 ? 100 : 50} color={result.headers.h1 === 1 ? 'green' : 'orange'} showLabel={false} />
                {result.headers.h1 !== 1 && (
                  <p className="text-orange-400 text-sm mt-2">Recomendado: 1 etiqueta H1 por página</p>
                )}
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">H2 - Subtítulos</span>
                  <span className="text-white font-medium">{result.headers.h2}</span>
                </div>
                <ProgressBar value={Math.min((result.headers.h2 / 10) * 100, 100)} color="blue" showLabel={false} />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">H3 - Subsecciones</span>
                  <span className="text-white font-medium">{result.headers.h3}</span>
                </div>
                <ProgressBar value={Math.min((result.headers.h3 / 20) * 100, 100)} color="purple" showLabel={false} />
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  )
}
