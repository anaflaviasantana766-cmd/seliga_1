'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { 
  BuildingOfficeIcon, 
  ShoppingCartIcon, 
  WrenchScrewdriverIcon,
  ChartBarIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  CogIcon,
  NewspaperIcon
} from '@heroicons/react/24/outline'

const modules = [
  {
    name: 'Construmanager',
    description: 'Plataforma para gestão e colaboração em projetos de obras civis',
    icon: BuildingOfficeIcon,
    color: 'bg-blue-500',
    features: ['Gestão de Projetos', 'Colaboração em Equipe', 'Controle de Cronograma'],
    href: '/modules/construmanager'
  },
  {
    name: 'Construcompras',
    description: 'Marketplace de compra e venda de materiais e serviços',
    icon: ShoppingCartIcon,
    color: 'bg-green-500',
    features: ['Catálogo de Produtos', 'Cotações Online', 'Gestão de Fornecedores'],
    href: '/modules/construcompras'
  },
  {
    name: 'Optimus',
    description: 'Plataforma para gestão de manutenção predial e facilities',
    icon: WrenchScrewdriverIcon,
    color: 'bg-purple-500',
    features: ['Manutenção Preventiva', 'Gestão de Facilities', 'Relatórios'],
    href: '/modules/optimus'
  },
  {
    name: 'Rede de Obras',
    description: 'Plataforma de inteligência de mercado para construção civil',
    icon: ChartBarIcon,
    color: 'bg-orange-500',
    features: ['Análise de Mercado', 'Tendências', 'Relatórios Inteligentes'],
    href: '/modules/rede-obras'
  },
  {
    name: 'Construpoint',
    description: 'Gerenciamento de qualidade, engenharia e planejamento',
    icon: CogIcon,
    color: 'bg-red-500',
    features: ['Controle de Qualidade', 'Planejamento', 'Engenharia'],
    href: '/modules/construpoint'
  },
  {
    name: 'Sim+',
    description: 'Plataforma para gestão da manutenção industrial',
    icon: WrenchScrewdriverIcon,
    color: 'bg-indigo-500',
    features: ['Manutenção Industrial', 'Gestão de Ativos', 'Simulação'],
    href: '/modules/sim-plus'
  },
  {
    name: 'Galeria da Arquitetura',
    description: 'Acervo de produções arquitetônicas brasileiras',
    icon: DocumentTextIcon,
    color: 'bg-pink-500',
    features: ['Portfólio de Projetos', 'Inspiração', 'Referências'],
    href: '/modules/galeria'
  },
  {
    name: 'Portal AECweb',
    description: 'Portal de conteúdo especializado e guias de fornecedores',
    icon: NewspaperIcon,
    color: 'bg-teal-500',
    features: ['Conteúdo Técnico', 'Guias de Fornecedores', 'Notícias'],
    href: '/modules/aecweb'
  }
]

export function Modules() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="modules" ref={ref} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Módulos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluções integradas para todas as necessidades da construção civil
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {modules.map((module, index) => (
            <motion.div
              key={module.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <Link href={module.href}>
                <div className="card hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1 h-full">
                  <div className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center mb-4`}>
                    <module.icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {module.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {module.description}
                  </p>
                  
                  <ul className="space-y-1">
                    {module.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-xs text-gray-500 flex items-center">
                        <div className="w-1 h-1 bg-primary-400 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-primary-600 text-sm font-medium group-hover:text-primary-700">
                      Saiba mais →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}