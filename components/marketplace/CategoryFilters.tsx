'use client'

import { motion } from 'framer-motion'
import { 
  BuildingOfficeIcon,
  WrenchScrewdriverIcon,
  PaintBrushIcon,
  BoltIcon,
  TruckIcon,
  CogIcon
} from '@heroicons/react/24/outline'

const categories = [
  {
    id: 'all',
    name: 'Todos os Produtos',
    icon: BuildingOfficeIcon,
    count: 1247,
    color: 'bg-gray-500'
  },
  {
    id: 'materials',
    name: 'Materiais de Construção',
    icon: BuildingOfficeIcon,
    count: 456,
    color: 'bg-blue-500'
  },
  {
    id: 'tools',
    name: 'Ferramentas',
    icon: WrenchScrewdriverIcon,
    count: 234,
    color: 'bg-green-500'
  },
  {
    id: 'finishing',
    name: 'Acabamentos',
    icon: PaintBrushIcon,
    count: 189,
    color: 'bg-purple-500'
  },
  {
    id: 'electrical',
    name: 'Elétrica',
    icon: BoltIcon,
    count: 156,
    color: 'bg-yellow-500'
  },
  {
    id: 'plumbing',
    name: 'Hidráulica',
    icon: CogIcon,
    count: 123,
    color: 'bg-red-500'
  },
  {
    id: 'services',
    name: 'Serviços',
    icon: TruckIcon,
    count: 89,
    color: 'bg-indigo-500'
  }
]

interface CategoryFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export function CategoryFilters({ selectedCategory, onCategoryChange }: CategoryFiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="card"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Categorias</h3>
      <div className="space-y-2">
        {categories.map((category, index) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            onClick={() => onCategoryChange(category.id)}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
              selectedCategory === category.id
                ? 'bg-primary-50 border-2 border-primary-200'
                : 'hover:bg-gray-50 border-2 border-transparent'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 ${category.color} rounded-lg flex items-center justify-center`}>
                <category.icon className="h-4 w-4 text-white" />
              </div>
              <div className="text-left">
                <div className={`text-sm font-medium ${
                  selectedCategory === category.id ? 'text-primary-700' : 'text-gray-900'
                }`}>
                  {category.name}
                </div>
              </div>
            </div>
            <span className={`text-xs px-2 py-1 rounded-full ${
              selectedCategory === category.id
                ? 'bg-primary-200 text-primary-800'
                : 'bg-gray-200 text-gray-600'
            }`}>
              {category.count}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Price Range Filter */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Faixa de Preço</h4>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Preço mínimo</label>
            <input
              type="number"
              placeholder="R$ 0"
              className="input-field text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Preço máximo</label>
            <input
              type="number"
              placeholder="R$ 10.000"
              className="input-field text-sm"
            />
          </div>
          <button className="w-full btn-primary text-sm">
            Aplicar Filtro
          </button>
        </div>
      </div>

      {/* Brand Filter */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Marcas</h4>
        <div className="space-y-2">
          {['Votorantim', 'Cimento Nacional', 'Tigre', 'Lorenzetti', 'Siemens'].map((brand) => (
            <label key={brand} className="flex items-center">
              <input
                type="checkbox"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">{brand}</span>
            </label>
          ))}
        </div>
      </div>
    </motion.div>
  )
}