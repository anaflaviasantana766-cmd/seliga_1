'use client'

import { motion } from 'framer-motion'
import { 
  BuildingOfficeIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'

const stats = [
  {
    name: 'Total de Projetos',
    value: '24',
    change: '+3',
    changeType: 'positive',
    icon: BuildingOfficeIcon,
    color: 'bg-blue-500'
  },
  {
    name: 'Em Andamento',
    value: '8',
    change: '+1',
    changeType: 'positive',
    icon: ClockIcon,
    color: 'bg-yellow-500'
  },
  {
    name: 'Finalizados',
    value: '12',
    change: '+2',
    changeType: 'positive',
    icon: CheckCircleIcon,
    color: 'bg-green-500'
  },
  {
    name: 'Pausados',
    value: '4',
    change: '0',
    changeType: 'neutral',
    icon: ExclamationTriangleIcon,
    color: 'bg-red-500'
  }
]

export function ProjectStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <div className="flex items-center mt-1">
                <span
                  className={`text-sm font-medium ${
                    stat.changeType === 'positive' 
                      ? 'text-green-600' 
                      : stat.changeType === 'negative'
                      ? 'text-red-600'
                      : 'text-gray-600'
                  }`}
                >
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">vs mês anterior</span>
              </div>
            </div>
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
              <stat.icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}