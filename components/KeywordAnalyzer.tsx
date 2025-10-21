'use client'

import React, { useState } from 'react'
import Card from './Card'
import Button from './Button'
import ProgressBar from './ProgressBar'
import { Key, TrendingUp, Search, BarChart3 } from 'lucide-react'

interface KeywordData {
  keyword: string
  count: number
  density: number
}

export default function KeywordAnalyzer() {
  const [text, setText] = useState('')
  const [targetKeywords, setTargetKeywords] = useState('')
  const [analyzed, setAnalyzed] = useState(false)
  const [keywords, setKeywords] = useState<KeywordData[]>([])
  const [targetResults, setTargetResults] = useState<Array<{ keyword: string; count: number; density: number; status: string }>>([])
  const [stats, setStats] = useState({
    totalWords: 0,
    uniqueWords: 0,
    sentences: 0,
    paragraphs: 0,
  })

  const analyzeText = () => {
    if (!text) return

    // Calcular estadísticas
    const words = text.toLowerCase().match(/\b[\w]+\b/g) || []
    const totalWords = words.length
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0).length

    // Contar frecuencia de palabras (excluyendo stop words)
    const stopWords = ['el', 'la', 'de', 'que', 'y', 'a', 'en', 'un', 'ser', 'se', 'no', 'haber', 'por', 'con', 'su', 'para', 'como', 'estar', 'tener', 'le', 'lo', 'todo', 'pero', 'mas', 'hacer', 'o', 'poder', 'decir', 'este', 'ir', 'otro', 'ese', 'si', 'me', 'ya', 'ver', 'porque', 'dar', 'cuando', 'él', 'muy', 'sin', 'vez', 'mucho', 'saber', 'qué', 'sobre', 'mi', 'alguno', 'mismo', 'yo', 'también', 'hasta', 'año', 'dos', 'querer', 'entre', 'así', 'primero', 'desde', 'grande', 'eso', 'ni', 'nos', 'llegar', 'pasar', 'tiempo', 'ella', 'sí', 'día', 'uno', 'bien', 'poco', 'deber', 'entonces', 'poner', 'cosa', 'tanto', 'hombre', 'parecer', 'nuestro', 'tan', 'donde', 'ahora', 'parte', 'después', 'vida', 'quedar', 'siempre', 'creer', 'hablar', 'llevar', 'dejar', 'nada', 'cada', 'seguir', 'menos', 'nuevo', 'encontrar', 'algo', 'solo', 'decir', 'estos', 'trabajar', 'llamar', 'mundo', 'venir', 'salir', 'pedir']

    const wordCount: { [key: string]: number } = {}
    words.forEach(word => {
      if (!stopWords.includes(word) && word.length > 3) {
        wordCount[word] = (wordCount[word] || 0) + 1
      }
    })

    // Ordenar por frecuencia
    const sortedKeywords = Object.entries(wordCount)
      .map(([keyword, count]) => ({
        keyword,
        count,
        density: (count / totalWords) * 100,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20)

    setKeywords(sortedKeywords)

    // Analizar palabras clave objetivo
    if (targetKeywords) {
      const targets = targetKeywords.split(',').map(k => k.trim().toLowerCase()).filter(k => k)
      const targetAnalysis = targets.map(target => {
        const count = (text.toLowerCase().match(new RegExp(`\\b${target}\\b`, 'g')) || []).length
        const density = (count / totalWords) * 100
        let status = 'low'
        if (density >= 1 && density <= 3) status = 'optimal'
        else if (density > 3) status = 'high'

        return { keyword: target, count, density, status }
      })
      setTargetResults(targetAnalysis)
    }

    setStats({
      totalWords,
      uniqueWords: Object.keys(wordCount).length,
      sentences,
      paragraphs,
    })

    setAnalyzed(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
        return 'green'
      case 'high':
        return 'orange'
      case 'low':
        return 'red'
      default:
        return 'gray'
    }
  }

  const getStatusMessage = (status: string) => {
    switch (status) {
      case 'optimal':
        return 'Densidad óptima (1-3%)'
      case 'high':
        return 'Densidad alta (>3%) - Riesgo de keyword stuffing'
      case 'low':
        return 'Densidad baja (<1%) - Aumentar uso'
      default:
        return 'Sin datos'
    }
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center">
          <Key className="w-6 h-6 mr-2 text-purple-400" />
          Analizador de Palabras Clave
        </h2>
        <p className="text-gray-400">
          Analiza la densidad de palabras clave en tu contenido y optimiza para SEO
        </p>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Contenido a Analizar</h3>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Pega aquí el contenido de tu página o artículo para analizar las palabras clave..."
              rows={12}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
          </Card>

          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Palabras Clave Objetivo</h3>
            <input
              type="text"
              value={targetKeywords}
              onChange={(e) => setTargetKeywords(e.target.value)}
              placeholder="marketing digital, SEO, posicionamiento web"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 mb-4"
            />
            <p className="text-gray-400 text-sm mb-4">Separa las palabras clave con comas</p>
            <Button onClick={analyzeText} disabled={!text} className="w-full">
              <Search className="w-5 h-5 mr-2" />
              Analizar Contenido
            </Button>
          </Card>

          {/* Target Keywords Analysis */}
          {analyzed && targetResults.length > 0 && (
            <Card>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-purple-400" />
                Análisis de Palabras Clave Objetivo
              </h3>
              <div className="space-y-4">
                {targetResults.map((result, index) => (
                  <div key={index} className="bg-white/5 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">{result.keyword}</span>
                      <div className="text-right">
                        <div className="text-white font-bold">{result.count} veces</div>
                        <div className={`text-sm ${
                          result.status === 'optimal' ? 'text-green-400' :
                          result.status === 'high' ? 'text-orange-400' :
                          'text-red-400'
                        }`}>
                          {result.density.toFixed(2)}% densidad
                        </div>
                      </div>
                    </div>
                    <ProgressBar
                      value={Math.min(result.density * 33, 100)}
                      color={getStatusColor(result.status)}
                      showLabel={false}
                    />
                    <p className={`text-sm mt-2 ${
                      result.status === 'optimal' ? 'text-green-400' :
                      result.status === 'high' ? 'text-orange-400' :
                      'text-red-400'
                    }`}>
                      {getStatusMessage(result.status)}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Results Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          {analyzed && (
            <>
              <Card>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2 text-purple-400" />
                  Estadísticas
                </h3>
                <div className="space-y-4">
                  <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-gray-400 text-sm">Total de Palabras</p>
                    <p className="text-3xl font-bold text-white mt-1">{stats.totalWords}</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-gray-400 text-sm">Palabras Únicas</p>
                    <p className="text-3xl font-bold text-white mt-1">{stats.uniqueWords}</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-gray-400 text-sm">Oraciones</p>
                    <p className="text-3xl font-bold text-white mt-1">{stats.sentences}</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg">
                    <p className="text-gray-400 text-sm">Párrafos</p>
                    <p className="text-3xl font-bold text-white mt-1">{stats.paragraphs}</p>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-xl font-bold text-white mb-4">Top Palabras Clave</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {keywords.map((kw, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-white/10">
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </span>
                        <span className="text-white">{kw.keyword}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-medium">{kw.count}</div>
                        <div className="text-gray-400 text-xs">{kw.density.toFixed(2)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h3 className="text-xl font-bold text-white mb-4">Recomendaciones</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                    <p className="text-gray-300">
                      La densidad ideal de palabras clave es del 1-3% del contenido total
                    </p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                    <p className="text-gray-300">
                      Usa variaciones y sinónimos de tus palabras clave principales
                    </p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                    <p className="text-gray-300">
                      Evita el keyword stuffing (uso excesivo de palabras clave)
                    </p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5"></div>
                    <p className="text-gray-300">
                      Prioriza la legibilidad y calidad del contenido sobre la densidad
                    </p>
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
