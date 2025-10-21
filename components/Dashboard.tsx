'use client'

import React from 'react'
import StatCard from './StatCard'
import Card from './Card'
import ProgressBar from './ProgressBar'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, Users, Globe, Zap, Search, Target, Award, AlertCircle } from 'lucide-react'

export default function Dashboard() {
  // Datos de ejemplo para los gráficos
  const trafficData = [
    { name: 'Ene', visitas: 4000, organico: 2400 },
    { name: 'Feb', visitas: 3000, organico: 1398 },
    { name: 'Mar', visitas: 2000, organico: 9800 },
    { name: 'Abr', visitas: 2780, organico: 3908 },
    { name: 'May', visitas: 1890, organico: 4800 },
    { name: 'Jun', visitas: 2390, organico: 3800 },
  ]

  const keywordData = [
    { name: 'Top 3', value: 45 },
    { name: 'Top 10', value: 120 },
    { name: 'Top 50', value: 280 },
    { name: 'Top 100', value: 450 },
  ]

  const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b']

  const seoScore = 87
  const pageSpeed = 92
  const mobileScore = 85
  const accessibilityScore = 78

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Score Principal */}
      <div className="text-center mb-8">
        <div className="inline-block">
          <div className="relative">
            <div className="w-48 h-48 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center mx-auto shadow-2xl">
              <div className="w-44 h-44 rounded-full bg-slate-900 flex flex-col items-center justify-center">
                <span className="text-6xl font-bold text-white">{seoScore}</span>
                <span className="text-gray-400 text-sm mt-2">SEO Score</span>
              </div>
            </div>
            <div className="absolute -top-2 -right-2">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center animate-pulse">
                <Award className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          <p className="text-gray-300 mt-4 text-lg">Excelente optimización SEO</p>
        </div>
      </div>

      {/* Estadísticas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tráfico Orgánico"
          value="24.5K"
          icon={TrendingUp}
          trend={{ value: 12.5, isPositive: true }}
          color="purple"
        />
        <StatCard
          title="Usuarios Activos"
          value="8,234"
          icon={Users}
          trend={{ value: 8.2, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Páginas Indexadas"
          value="1,432"
          icon={Globe}
          trend={{ value: 3.1, isPositive: true }}
          color="green"
        />
        <StatCard
          title="Velocidad de Carga"
          value="1.2s"
          icon={Zap}
          trend={{ value: 5.4, isPositive: false }}
          color="orange"
        />
      </div>

      {/* Métricas de Rendimiento */}
      <Card>
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
          <Target className="w-6 h-6 mr-2 text-purple-400" />
          Métricas de Rendimiento
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <ProgressBar
              value={seoScore}
              label="SEO Score"
              color="purple"
            />
          </div>
          <div>
            <ProgressBar
              value={pageSpeed}
              label="Page Speed"
              color="green"
            />
          </div>
          <div>
            <ProgressBar
              value={mobileScore}
              label="Mobile Score"
              color="blue"
            />
          </div>
          <div>
            <ProgressBar
              value={accessibilityScore}
              label="Accessibility"
              color="orange"
            />
          </div>
        </div>
      </Card>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tráfico Web */}
        <Card>
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-purple-400" />
            Tráfico Web
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="visitas"
                stroke="#8b5cf6"
                strokeWidth={3}
                name="Total Visitas"
              />
              <Line
                type="monotone"
                dataKey="organico"
                stroke="#3b82f6"
                strokeWidth={3}
                name="Tráfico Orgánico"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Distribución de Keywords */}
        <Card>
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <Search className="w-5 h-5 mr-2 text-purple-400" />
            Posición de Keywords
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={keywordData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {keywordData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Alertas y Recomendaciones */}
      <Card>
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <AlertCircle className="w-5 h-5 mr-2 text-orange-400" />
          Recomendaciones de Optimización
        </h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
            <div>
              <h4 className="text-white font-medium">Optimizar imágenes</h4>
              <p className="text-gray-400 text-sm mt-1">
                23 imágenes sin comprimir detectadas. Comprimir puede mejorar la velocidad en un 15%.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <div>
              <h4 className="text-white font-medium">Meta descripciones faltantes</h4>
              <p className="text-gray-400 text-sm mt-1">
                12 páginas no tienen meta descripción. Agregar puede mejorar el CTR.
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <div>
              <h4 className="text-white font-medium">Estructura de headings correcta</h4>
              <p className="text-gray-400 text-sm mt-1">
                Excelente jerarquía de encabezados en todas las páginas principales.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
