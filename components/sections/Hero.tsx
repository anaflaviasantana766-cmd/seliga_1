'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRightIcon, PlayIcon } from '@heroicons/react/24/outline'

export function Hero() {
  return (
    <section className="hero-gradient min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Hub de Plataformas
              <span className="block text-yellow-300">Digitais</span>
              <span className="block">Construção Civil</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Conectamos fabricantes, construtores e profissionais da construção civil 
              através de soluções digitais integradas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/register"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center group"
              >
                Começar Agora
                <ArrowRightIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              
              <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center group">
                <PlayIcon className="mr-2 h-5 w-5" />
                Ver Demo
              </button>
            </div>

            <div className="flex items-center space-x-8 text-blue-100">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                <span>+50.000 usuários</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
                <span>+1.000 empresas</span>
              </div>
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 rounded-lg p-4 text-white">
                    <div className="w-8 h-8 bg-yellow-400 rounded-lg mb-3"></div>
                    <h3 className="font-semibold mb-1">Construmanager</h3>
                    <p className="text-sm text-blue-100">Gestão de Projetos</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-white">
                    <div className="w-8 h-8 bg-green-400 rounded-lg mb-3"></div>
                    <h3 className="font-semibold mb-1">Construcompras</h3>
                    <p className="text-sm text-blue-100">Marketplace</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-white">
                    <div className="w-8 h-8 bg-purple-400 rounded-lg mb-3"></div>
                    <h3 className="font-semibold mb-1">Optimus</h3>
                    <p className="text-sm text-blue-100">Manutenção</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-white">
                    <div className="w-8 h-8 bg-red-400 rounded-lg mb-3"></div>
                    <h3 className="font-semibold mb-1">Rede de Obras</h3>
                    <p className="text-sm text-blue-100">Inteligência</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-yellow-400/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-green-400/20 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}