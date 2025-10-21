'use client'

import React, { useState } from 'react'
import Card from './Card'
import Button from './Button'
import { Tag, CheckCircle, XCircle, Copy, Facebook, Twitter, Link as LinkIcon } from 'lucide-react'

export default function MetaTagChecker() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    keywords: '',
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    twitterCard: 'summary_large_image',
  })

  const [copied, setCopied] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const generateMetaTags = () => {
    const tags = `<!-- Meta Tags Básicos -->
<title>${formData.title || 'Tu Título Aquí'}</title>
<meta name="description" content="${formData.description || 'Tu descripción aquí'}">
<meta name="keywords" content="${formData.keywords || 'palabra1, palabra2, palabra3'}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:title" content="${formData.ogTitle || formData.title || 'Tu Título Aquí'}">
<meta property="og:description" content="${formData.ogDescription || formData.description || 'Tu descripción aquí'}">
<meta property="og:image" content="${formData.ogImage || 'https://tu-sitio.com/imagen.jpg'}">

<!-- Twitter -->
<meta name="twitter:card" content="${formData.twitterCard}">
<meta name="twitter:title" content="${formData.ogTitle || formData.title || 'Tu Título Aquí'}">
<meta name="twitter:description" content="${formData.ogDescription || formData.description || 'Tu descripción aquí'}">
<meta name="twitter:image" content="${formData.ogImage || 'https://tu-sitio.com/imagen.jpg'}">

<!-- Adicionales -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta charset="UTF-8">
<link rel="canonical" href="https://tu-sitio.com/pagina-actual">`

    return tags
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateMetaTags())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getTitleStatus = () => {
    const length = formData.title.length
    if (length === 0) return { color: 'gray', message: 'Sin título' }
    if (length < 30) return { color: 'orange', message: 'Demasiado corto' }
    if (length > 60) return { color: 'orange', message: 'Demasiado largo' }
    return { color: 'green', message: 'Longitud óptima' }
  }

  const getDescriptionStatus = () => {
    const length = formData.description.length
    if (length === 0) return { color: 'gray', message: 'Sin descripción' }
    if (length < 120) return { color: 'orange', message: 'Demasiado corta' }
    if (length > 160) return { color: 'orange', message: 'Demasiado larga' }
    return { color: 'green', message: 'Longitud óptima' }
  }

  const titleStatus = getTitleStatus()
  const descriptionStatus = getDescriptionStatus()

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <Card>
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center">
          <Tag className="w-6 h-6 mr-2 text-purple-400" />
          Generador de Meta Tags
        </h2>
        <p className="text-gray-400">
          Crea y optimiza tus meta tags para mejorar el SEO y la apariencia en redes sociales
        </p>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulario */}
        <div className="space-y-6">
          {/* Meta Tags Básicos */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <LinkIcon className="w-5 h-5 mr-2 text-purple-400" />
              Meta Tags Básicos
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2 flex items-center justify-between">
                  <span>Título de la Página</span>
                  <span className={`text-xs ${
                    titleStatus.color === 'green' ? 'text-green-400' :
                    titleStatus.color === 'orange' ? 'text-orange-400' :
                    'text-gray-400'
                  }`}>
                    {formData.title.length}/60 - {titleStatus.message}
                  </span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Título SEO optimizado - Tu Marca"
                  maxLength={60}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2 flex items-center justify-between">
                  <span>Meta Descripción</span>
                  <span className={`text-xs ${
                    descriptionStatus.color === 'green' ? 'text-green-400' :
                    descriptionStatus.color === 'orange' ? 'text-orange-400' :
                    'text-gray-400'
                  }`}>
                    {formData.description.length}/160 - {descriptionStatus.message}
                  </span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Descripción breve y atractiva de tu página que aparecerá en los resultados de búsqueda"
                  maxLength={160}
                  rows={3}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Palabras Clave</label>
                <input
                  type="text"
                  name="keywords"
                  value={formData.keywords}
                  onChange={handleChange}
                  placeholder="SEO, marketing digital, optimización web"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p className="text-gray-500 text-xs mt-1">Separa las palabras clave con comas</p>
              </div>
            </div>
          </Card>

          {/* Open Graph Tags */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Facebook className="w-5 h-5 mr-2 text-blue-400" />
              Open Graph (Facebook)
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Título OG</label>
                <input
                  type="text"
                  name="ogTitle"
                  value={formData.ogTitle}
                  onChange={handleChange}
                  placeholder="Deja vacío para usar el título principal"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Descripción OG</label>
                <textarea
                  name="ogDescription"
                  value={formData.ogDescription}
                  onChange={handleChange}
                  placeholder="Deja vacío para usar la descripción principal"
                  rows={2}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">URL de Imagen OG</label>
                <input
                  type="url"
                  name="ogImage"
                  value={formData.ogImage}
                  onChange={handleChange}
                  placeholder="https://tu-sitio.com/imagen-1200x630.jpg"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p className="text-gray-500 text-xs mt-1">Recomendado: 1200x630px</p>
              </div>
            </div>
          </Card>

          {/* Twitter Card */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Twitter className="w-5 h-5 mr-2 text-blue-400" />
              Twitter Card
            </h3>
            <div>
              <label className="block text-gray-300 mb-2">Tipo de Card</label>
              <select
                name="twitterCard"
                value={formData.twitterCard}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="summary">Summary</option>
                <option value="summary_large_image">Summary Large Image</option>
                <option value="app">App</option>
                <option value="player">Player</option>
              </select>
            </div>
          </Card>
        </div>

        {/* Preview y Código */}
        <div className="space-y-6">
          {/* Vista Previa Google */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Vista Previa en Google</h3>
            <div className="bg-white p-4 rounded-lg">
              <div className="text-sm text-blue-600 mb-1">
                https://tu-sitio.com › página
              </div>
              <div className="text-lg text-blue-800 hover:underline cursor-pointer mb-1">
                {formData.title || 'Título de tu página - Tu Marca'}
              </div>
              <div className="text-sm text-gray-600">
                {formData.description || 'Esta es la descripción que aparecerá en los resultados de búsqueda de Google. Asegúrate de que sea atractiva y descriptiva.'}
              </div>
            </div>
          </Card>

          {/* Vista Previa Facebook */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Vista Previa en Facebook</h3>
            <div className="bg-white rounded-lg overflow-hidden">
              <div className="bg-gray-200 h-48 flex items-center justify-center">
                {formData.ogImage ? (
                  <img src={formData.ogImage} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-gray-400 text-center">
                    <div className="text-4xl mb-2">🖼️</div>
                    <div className="text-sm">Imagen OG (1200x630)</div>
                  </div>
                )}
              </div>
              <div className="p-4 border-t">
                <div className="text-xs text-gray-500 uppercase mb-1">TU-SITIO.COM</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">
                  {formData.ogTitle || formData.title || 'Título de tu página'}
                </div>
                <div className="text-sm text-gray-600">
                  {formData.ogDescription || formData.description || 'Descripción que aparecerá cuando compartas el enlace'}
                </div>
              </div>
            </div>
          </Card>

          {/* Código Generado */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Código Generado</h3>
              <Button onClick={copyToClipboard} size="sm">
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copiar
                  </>
                )}
              </Button>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-green-400 text-sm">
                <code>{generateMetaTags()}</code>
              </pre>
            </div>
          </Card>

          {/* Checklist */}
          <Card>
            <h3 className="text-xl font-bold text-white mb-4">Checklist de Optimización</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                {formData.title.length >= 30 && formData.title.length <= 60 ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400" />
                )}
                <span className="text-white">Título entre 30-60 caracteres</span>
              </div>
              <div className="flex items-center space-x-3">
                {formData.description.length >= 120 && formData.description.length <= 160 ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400" />
                )}
                <span className="text-white">Descripción entre 120-160 caracteres</span>
              </div>
              <div className="flex items-center space-x-3">
                {formData.keywords ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400" />
                )}
                <span className="text-white">Palabras clave definidas</span>
              </div>
              <div className="flex items-center space-x-3">
                {formData.ogImage ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400" />
                )}
                <span className="text-white">Imagen OG configurada</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
