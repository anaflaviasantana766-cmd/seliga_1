'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ShoppingCartIcon,
  HeartIcon,
  StarIcon,
  TruckIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'

// Mock data - em produção viria de uma API
const mockProducts = [
  {
    id: '1',
    name: 'Cimento CP-II-Z-32',
    brand: 'Votorantim',
    price: 28.90,
    originalPrice: 32.90,
    rating: 4.5,
    reviewCount: 124,
    image: '/api/placeholder/300/200',
    category: 'materials',
    inStock: true,
    stock: 150,
    description: 'Cimento Portland composto com pozolana, ideal para estruturas gerais',
    features: ['Resistência 32 MPa', 'Pozolana', '50kg'],
    delivery: 'Entrega em 2-3 dias úteis',
    isFavorite: false
  },
  {
    id: '2',
    name: 'Furadeira de Impacto 800W',
    brand: 'Bosch',
    price: 189.90,
    originalPrice: 229.90,
    rating: 4.8,
    reviewCount: 89,
    image: '/api/placeholder/300/200',
    category: 'tools',
    inStock: true,
    stock: 25,
    description: 'Furadeira de impacto profissional com 800W de potência',
    features: ['800W', 'Velocidade variável', 'Cabo 3m'],
    delivery: 'Entrega em 1-2 dias úteis',
    isFavorite: true
  },
  {
    id: '3',
    name: 'Tinta Acrílica Branca 18L',
    brand: 'Suvinil',
    price: 89.90,
    originalPrice: 99.90,
    rating: 4.3,
    reviewCount: 67,
    image: '/api/placeholder/300/200',
    category: 'finishing',
    inStock: true,
    stock: 45,
    description: 'Tinta acrílica de alta qualidade para interiores e exteriores',
    features: ['18L', 'Acabamento fosco', 'Lavável'],
    delivery: 'Entrega em 2-3 dias úteis',
    isFavorite: false
  },
  {
    id: '4',
    name: 'Cabo Elétrico 2,5mm² 100m',
    brand: 'Prysmian',
    price: 145.90,
    originalPrice: 165.90,
    rating: 4.6,
    reviewCount: 156,
    image: '/api/placeholder/300/200',
    category: 'electrical',
    inStock: true,
    stock: 30,
    description: 'Cabo elétrico flexível para instalações residenciais',
    features: ['2,5mm²', '100m', 'Flexível'],
    delivery: 'Entrega em 1-2 dias úteis',
    isFavorite: false
  },
  {
    id: '5',
    name: 'Tubo PVC 50mm 3m',
    brand: 'Tigre',
    price: 12.90,
    originalPrice: 15.90,
    rating: 4.4,
    reviewCount: 203,
    image: '/api/placeholder/300/200',
    category: 'plumbing',
    inStock: true,
    stock: 200,
    description: 'Tubo de PVC para esgoto e águas pluviais',
    features: ['50mm', '3m', 'PVC'],
    delivery: 'Entrega em 2-3 dias úteis',
    isFavorite: false
  },
  {
    id: '6',
    name: 'Serviço de Instalação Elétrica',
    brand: 'EletroPro',
    price: 450.00,
    originalPrice: 500.00,
    rating: 4.9,
    reviewCount: 34,
    image: '/api/placeholder/300/200',
    category: 'services',
    inStock: true,
    stock: 1,
    description: 'Serviço completo de instalação elétrica residencial',
    features: ['Instalação completa', 'Garantia 1 ano', 'Certificado'],
    delivery: 'Agendamento em até 48h',
    isFavorite: false
  }
]

interface ProductGridProps {
  searchQuery: string
  selectedCategory: string
  onAddToCart: (product: any) => void
}

export function ProductGrid({ searchQuery, selectedCategory, onAddToCart }: ProductGridProps) {
  const [favorites, setFavorites] = useState<string[]>([])

  // Filter products based on search and category
  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600">
          {filteredProducts.length} produto(s) encontrado(s)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="card group hover:shadow-lg transition-all duration-300"
          >
            {/* Product Image */}
            <div className="relative mb-4">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg overflow-hidden">
                <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Imagem do Produto</span>
                </div>
              </div>
              
              {/* Discount Badge */}
              {product.originalPrice > product.price && (
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </div>
              )}
              
              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              >
                {favorites.includes(product.id) ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <HeartIcon className="h-5 w-5 text-gray-400 hover:text-red-500" />
                )}
              </button>
            </div>

            {/* Product Info */}
            <div className="space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600">{product.brand}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviewCount})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-gray-900">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through">
                    R$ {product.originalPrice.toFixed(2).replace('.', ',')}
                  </span>
                )}
              </div>

              {/* Features */}
              <div className="space-y-1">
                {product.features.slice(0, 2).map((feature, i) => (
                  <div key={i} className="flex items-center text-sm text-gray-600">
                    <div className="w-1 h-1 bg-primary-400 rounded-full mr-2"></div>
                    {feature}
                  </div>
                ))}
              </div>

              {/* Delivery */}
              <div className="flex items-center text-sm text-gray-600">
                <TruckIcon className="h-4 w-4 mr-1" />
                {product.delivery}
              </div>

              {/* Stock Status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm">
                  <ShieldCheckIcon className="h-4 w-4 mr-1 text-green-500" />
                  <span className="text-green-600 font-medium">
                    {product.inStock ? 'Em estoque' : 'Fora de estoque'}
                  </span>
                </div>
                {product.inStock && (
                  <span className="text-xs text-gray-500">
                    {product.stock} unidades
                  </span>
                )}
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => onAddToCart(product)}
                disabled={!product.inStock}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <ShoppingCartIcon className="h-4 w-4 mr-2" />
                Adicionar ao Carrinho
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum produto encontrado</h3>
          <p className="text-gray-500">Tente ajustar os filtros ou termos de busca.</p>
        </div>
      )}
    </div>
  )
}