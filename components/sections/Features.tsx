'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  CheckCircleIcon,
  ShieldCheckIcon,
  ClockIcon,
  ChartBarIcon,
  UsersIcon,
  DevicePhoneMobileIcon
} from '@heroicons/react/24/outline'

const features = [
  {
    title: 'Integração Completa',
    description: 'Todos os módulos se comunicam entre si, criando um ecossistema unificado',
    icon: CheckCircleIcon,
    color: 'text-green-600'
  },
  {
    title: 'Segurança Avançada',
    description: 'Proteção de dados com criptografia de ponta e conformidade com LGPD',
    icon: ShieldCheckIcon,
    color: 'text-blue-600'
  },
  {
    title: 'Tempo Real',
    description: 'Atualizações instantâneas e sincronização automática entre dispositivos',
    icon: ClockIcon,
    color: 'text-purple-600'
  },
  {
    title: 'Analytics Inteligente',
    description: 'Relatórios detalhados e insights para tomada de decisão estratégica',
    icon: ChartBarIcon,
    color: 'text-orange-600'
  },
  {
    title: 'Colaboração em Equipe',
    description: 'Ferramentas para trabalho em equipe e comunicação eficiente',
    icon: UsersIcon,
    color: 'text-indigo-600'
  },
  {
    title: 'Mobile First',
    description: 'Interface otimizada para dispositivos móveis e tablets',
    icon: DevicePhoneMobileIcon,
    color: 'text-pink-600'
  }
]

export function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="features" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Por que Escolher Nossa Plataforma?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tecnologia de ponta e experiência do usuário excepcional
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center`}>
                <feature.icon className={`h-8 w-8 ${feature.color}`} />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Pronto para Transformar sua Empresa?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Junte-se a milhares de empresas que já utilizam nossa plataforma 
              para otimizar seus processos e aumentar a produtividade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Começar Teste Grátis
              </button>
              <button className="btn-secondary">
                Agendar Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}