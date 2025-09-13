'use client'

import { motion } from 'framer-motion'
import { 
  BuildingOfficeIcon, 
  ShoppingCartIcon, 
  WrenchScrewdriverIcon,
  ChartBarIcon 
} from '@heroicons/react/24/outline'

const stats = [
  {
    name: 'Projetos Ativos',
    value: '12',
    change: '+2',
    changeType: 'positive',
    icon: BuildingOfficeIcon,
    color: 'bg-blue-500'
  },
  {
    name: 'Pedidos Pendentes',
    value: '8',
    change: '+3',
    changeType: 'positive',
    icon: ShoppingCartIcon,
    color: 'bg-green-500'
  },
  {
    name: 'Manutenções Agendadas',
    value: '5',
    change: '-1',
    changeType: 'negative',
    icon: WrenchScrewdriverIcon,
    color: 'bg-purple-500'
  },
  {
    name: 'Relatórios Gerados',
    value: '24',
    change: '+12',
    changeType: 'positive',
    icon: ChartBarIcon,
    color: 'bg-orange-500'
  }
]

export function StatsCards() {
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
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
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