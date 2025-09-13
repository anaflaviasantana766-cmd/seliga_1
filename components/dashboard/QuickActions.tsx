'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  PlusIcon,
  DocumentTextIcon,
  ShoppingCartIcon,
  WrenchScrewdriverIcon,
  ChartBarIcon,
  CogIcon
} from '@heroicons/react/24/outline'

const quickActions = [
  {
    name: 'Novo Projeto',
    description: 'Criar um novo projeto de construção',
    href: '/dashboard/projects/new',
    icon: PlusIcon,
    color: 'bg-blue-500'
  },
  {
    name: 'Fazer Pedido',
    description: 'Comprar materiais e serviços',
    href: '/dashboard/marketplace/orders/new',
    icon: ShoppingCartIcon,
    color: 'bg-green-500'
  },
  {
    name: 'Agendar Manutenção',
    description: 'Programar manutenção preventiva',
    href: '/dashboard/maintenance/schedule',
    icon: WrenchScrewdriverIcon,
    color: 'bg-purple-500'
  },
  {
    name: 'Gerar Relatório',
    description: 'Criar relatórios de performance',
    href: '/dashboard/analytics/reports',
    icon: ChartBarIcon,
    color: 'bg-orange-500'
  },
  {
    name: 'Configurar Sistema',
    description: 'Ajustar configurações da plataforma',
    href: '/dashboard/settings',
    icon: CogIcon,
    color: 'bg-gray-500'
  },
  {
    name: 'Documentação',
    description: 'Acessar guias e tutoriais',
    href: '/dashboard/docs',
    icon: DocumentTextIcon,
    color: 'bg-indigo-500'
  }
]

export function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="card"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions.map((action, index) => (
          <Link
            key={action.name}
            href={action.href}
            className="group p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <action.icon className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                  {action.name}
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  {action.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  )
}