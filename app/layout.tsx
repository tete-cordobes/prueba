import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SEO Analyzer Pro - Herramienta Profesional de Análisis SEO',
  description: 'Analiza y optimiza tu sitio web con nuestra herramienta profesional de SEO. Obtén métricas detalladas, auditorías técnicas y recomendaciones.',
  keywords: 'SEO, análisis SEO, optimización web, meta tags, palabras clave, auditoría SEO',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
