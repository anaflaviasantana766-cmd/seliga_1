'use client'

import { motion } from 'framer-motion'
import { 
  BuildingOfficeIcon,
  ShoppingCartIcon,
  WrenchScrewdriverIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline'

const activities = [
  {
    id: 1,
    type: 'project',
    title: 'Projeto "Torre Residencial" criado',
    description: 'Novo projeto de construção iniciado',
    time: '2 horas atrás',
    icon: BuildingOfficeIcon,
    color: 'bg-blue-500'
  },
  {
    id: 2,
    type: 'order',
    title: 'Pedido #1234 aprovado',
    description: 'Materiais de construção liberados',
    time: '4 horas atrás',
    icon: ShoppingCartIcon,
    color: 'bg-green-500'
  },
  {
    id: 3,
    type: 'maintenance',
    title: 'Manutenção agendada',
    description: 'Sistema de ar condicionado - Edifício A',
    time: '1 dia atrás',
    icon: WrenchScrewdriverIcon,
    color: 'bg-purple-500'
  },
  {
    id: 4,
    type: 'completion',
    title: 'Projeto "Shopping Center" finalizado',
    description: 'Todas as etapas concluídas com sucesso',
    time: '2 dias atrás',
    icon: CheckCircleIcon,
    color: 'bg-green-600'
  },
  {
    id: 5,
    type: 'pending',
    title: 'Aguardando aprovação',
    description: 'Documentação do projeto "Hospital"',
    time: '3 dias atrás',
    icon: ClockIcon,
    color: 'bg-yellow-500'
  }
]

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Atividade Recente</h3>
        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
          Ver todas
        </button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className={`w-8 h-8 ${activity.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
              <activity.icon className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
              <p className="text-sm text-gray-500 mt-1">{activity.description}</p>
              <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}