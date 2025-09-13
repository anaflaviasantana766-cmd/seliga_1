'use client'

import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const chartData = [
  { name: 'Jan', projetos: 4, vendas: 2400 },
  { name: 'Fev', projetos: 3, vendas: 1398 },
  { name: 'Mar', projetos: 8, vendas: 9800 },
  { name: 'Abr', projetos: 6, vendas: 3908 },
  { name: 'Mai', projetos: 9, vendas: 4800 },
  { name: 'Jun', projetos: 12, vendas: 3800 },
]

const projectStatusData = [
  { name: 'Planejamento', value: 3, color: '#3B82F6' },
  { name: 'Em Andamento', value: 8, color: '#10B981' },
  { name: 'Finalizado', value: 5, color: '#6B7280' },
  { name: 'Pausado', value: 2, color: '#F59E0B' },
]

export function DashboardOverview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="space-y-6"
    >
      {/* Performance Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance dos Últimos 6 Meses</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="projetos" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Projetos"
              />
              <Line 
                type="monotone" 
                dataKey="vendas" 
                stroke="#10B981" 
                strokeWidth={2}
                name="Vendas (R$)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Project Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status dos Projetos</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectStatusData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribuição por Status</h3>
          <div className="space-y-4">
            {projectStatusData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700">{item.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-gray-900">{item.value}</span>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${(item.value / 18) * 100}%`,
                        backgroundColor: item.color 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}