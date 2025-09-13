'use client';

import { useState } from 'react';
import { Module } from '@/types';
import { 
  Building2, 
  Wrench, 
  TrendingUp, 
  ShoppingCart, 
  Factory, 
  Palette, 
  CheckSquare, 
  Newspaper, 
  Store,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';

const modules: Module[] = [
  {
    id: 'construmanager',
    name: 'Construmanager',
    description: 'Plataforma para gestão e colaboração em projetos de obras civis',
    icon: 'Building2',
    color: 'bg-blue-500',
    features: ['Gerenciamento de documentos', 'Controle de prazos', 'Comunicação integrada'],
    status: 'active'
  },
  {
    id: 'optimus',
    name: 'Optimus',
    description: 'Plataforma para gestão de manutenção predial e facilities',
    icon: 'Wrench',
    color: 'bg-green-500',
    features: ['Monitoramento de ativos', 'Agendamento de manutenções', 'Relatórios de desempenho'],
    status: 'active'
  },
  {
    id: 'rede-obras',
    name: 'Rede de Obras',
    description: 'Plataforma de inteligência de mercado para a construção civil',
    icon: 'TrendingUp',
    color: 'bg-purple-500',
    features: ['Dados do setor', 'Análise de tendências', 'Oportunidades de mercado'],
    status: 'development'
  },
  {
    id: 'construcompras',
    name: 'Construcompras',
    description: 'Plataforma de compra e venda de materiais e serviços',
    icon: 'ShoppingCart',
    color: 'bg-orange-500',
    features: ['Marketplace', 'Sistema de cotações', 'Avaliações de fornecedores'],
    status: 'active'
  },
  {
    id: 'sim-plus',
    name: 'Sim+',
    description: 'Plataforma para gestão da manutenção industrial',
    icon: 'Factory',
    color: 'bg-red-500',
    features: ['Monitoramento IoT', 'Gestão de ordens', 'Análise de KPIs'],
    status: 'development'
  },
  {
    id: 'galeria-arquitetura',
    name: 'Galeria da Arquitetura',
    description: 'Acervo de produções arquitetônicas brasileiras',
    icon: 'Palette',
    color: 'bg-pink-500',
    features: ['Portfólio de projetos', 'Detalhes técnicos', 'Galeria interativa'],
    status: 'active'
  },
  {
    id: 'construpoint',
    name: 'Construpoint',
    description: 'Gerenciamento de qualidade, engenharia e planejamento',
    icon: 'CheckSquare',
    color: 'bg-indigo-500',
    features: ['Checklists de qualidade', 'Planejamento de cronogramas', 'Relatórios de conformidade'],
    status: 'development'
  },
  {
    id: 'portal-aecweb',
    name: 'Portal AECweb',
    description: 'Portal de conteúdo especializado e guias de fornecedores',
    icon: 'Newspaper',
    color: 'bg-teal-500',
    features: ['Artigos e notícias', 'Diretório de fornecedores', 'Eventos e webinars'],
    status: 'active'
  },
  {
    id: 'marketplace',
    name: 'Marketplace',
    description: 'Plataforma que conecta fabricantes com sua rede de vendas',
    icon: 'Store',
    color: 'bg-yellow-500',
    features: ['Cadastro de fabricantes', 'Gestão de pedidos', 'Relatórios de vendas'],
    status: 'coming-soon'
  }
];

const iconMap = {
  Building2,
  Wrench,
  TrendingUp,
  ShoppingCart,
  Factory,
  Palette,
  CheckSquare,
  Newspaper,
  Store
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Building2 className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">Construmarket</span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#modules" className="text-gray-600 hover:text-gray-900">Módulos</a>
              <a href="#about" className="text-gray-600 hover:text-gray-900">Sobre</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900">Contato</a>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">Login</button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Começar
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Hub de Soluções Digitais para Construção Civil
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Plataformas integradas para gestão, manutenção, compras e inteligência de mercado
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Explorar Módulos
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Ver Demonstração
            </button>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Módulos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluções especializadas para cada necessidade da construção civil, 
              facilities e manutenção industrial
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module) => {
              const IconComponent = iconMap[module.icon as keyof typeof iconMap];
              return (
                <div 
                  key={module.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200"
                >
                  <div className={`${module.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {module.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {module.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Principais funcionalidades:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {module.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      module.status === 'active' ? 'bg-green-100 text-green-800' :
                      module.status === 'development' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {module.status === 'active' ? 'Ativo' :
                       module.status === 'development' ? 'Em Desenvolvimento' :
                       'Em Breve'}
                    </span>
                    
                    <a 
                      href={module.id === 'construmanager' ? '/modules/construmanager' :
                           module.id === 'optimus' ? '/modules/optimus' :
                           module.id === 'construcompras' ? '/modules/construcompras' : '#'}
                      className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Saiba mais
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sobre o Construmarket
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Somos um hub de plataformas digitais que oferece soluções integradas 
              para a construção civil, facilities e manutenção industrial
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Gestão Integrada</h3>
              <p className="text-gray-600">
                Soluções que conectam todos os aspectos da construção civil em uma única plataforma
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Inteligência de Mercado</h3>
              <p className="text-gray-600">
                Dados e análises para tomar decisões estratégicas baseadas em informações do setor
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Manutenção Inteligente</h3>
              <p className="text-gray-600">
                Tecnologia IoT e IA para otimizar a manutenção predial e industrial
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Building2 className="h-8 w-8 text-blue-400" />
                <span className="ml-2 text-xl font-bold">Construmarket</span>
              </div>
              <p className="text-gray-400">
                Hub de soluções digitais para construção civil, facilities e manutenção industrial.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Módulos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Construmanager</a></li>
                <li><a href="#" className="hover:text-white">Optimus</a></li>
                <li><a href="#" className="hover:text-white">Construcompras</a></li>
                <li><a href="#" className="hover:text-white">Sim+</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Recursos</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Documentação</a></li>
                <li><a href="#" className="hover:text-white">API</a></li>
                <li><a href="#" className="hover:text-white">Suporte</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contato</h3>
              <ul className="space-y-2 text-gray-400">
                <li>contato@construmarket.com.br</li>
                <li>+55 (11) 9999-9999</li>
                <li>São Paulo, SP - Brasil</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Construmarket. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}