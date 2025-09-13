'use client';

import { useState } from 'react';
import { Supplier, Product, Quote } from '@/types';
import ModuleNavigation from '@/components/ModuleNavigation';
import { 
  ShoppingCart, 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Package, 
  DollarSign,
  Settings,
  Bell,
  ShoppingBag,
  Users,
  Award
} from 'lucide-react';

// Mock data para demonstração
const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'Materiais São Paulo Ltda',
    description: 'Fornecedor especializado em materiais de construção civil',
    category: 'Materiais de Construção',
    rating: 4.8,
    location: 'São Paulo, SP',
    contact: {
      email: 'contato@materiaissaopaulo.com.br',
      phone: '(11) 9999-9999',
      address: 'Rua das Construções, 123',
      website: 'www.materiaissaopaulo.com.br'
    },
    products: [],
    certifications: ['ISO 9001', 'ISO 14001']
  },
  {
    id: '2',
    name: 'Equipamentos Industriais BR',
    description: 'Distribuidor de equipamentos para construção e mineração',
    category: 'Equipamentos',
    rating: 4.6,
    location: 'Rio de Janeiro, RJ',
    contact: {
      email: 'vendas@equipamentosbr.com.br',
      phone: '(21) 8888-8888',
      address: 'Av. Industrial, 456'
    },
    products: [],
    certifications: ['ISO 9001']
  }
];

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Cimento Portland CP-II-Z-32',
    description: 'Cimento para uso geral em construção civil',
    category: 'Materiais de Construção',
    price: 45.90,
    unit: 'saco 50kg',
    supplierId: '1',
    images: ['/images/cimento.jpg'],
    specifications: {
      'Resistência': '32 MPa',
      'Tempo de pega': '2-4 horas',
      'Norma': 'NBR 11578'
    },
    availability: true
  },
  {
    id: '2',
    name: 'Tijolo Cerâmico 9x19x19cm',
    description: 'Tijolo cerâmico para alvenaria estrutural',
    category: 'Materiais de Construção',
    price: 1.20,
    unit: 'unidade',
    supplierId: '1',
    images: ['/images/tijolo.jpg'],
    specifications: {
      'Dimensões': '9x19x19cm',
      'Resistência': '8 MPa',
      'Absorção': 'Máx 20%'
    },
    availability: true
  },
  {
    id: '3',
    name: 'Betoneira 400L',
    description: 'Betoneira elétrica para mistura de concreto',
    category: 'Equipamentos',
    price: 2500.00,
    unit: 'unidade',
    supplierId: '2',
    images: ['/images/betoneira.jpg'],
    specifications: {
      'Capacidade': '400 litros',
      'Potência': '3 CV',
      'Voltagem': '220V'
    },
    availability: true
  }
];

const mockQuotes: Quote[] = [
  {
    id: '1',
    productId: '1',
    supplierId: '1',
    quantity: 100,
    unitPrice: 45.90,
    totalPrice: 4590.00,
    validUntil: new Date('2024-02-15'),
    status: 'pending'
  },
  {
    id: '2',
    productId: '2',
    supplierId: '1',
    quantity: 1000,
    unitPrice: 1.20,
    totalPrice: 1200.00,
    validUntil: new Date('2024-02-20'),
    status: 'accepted'
  }
];

export default function ConstrucomprasPage() {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'suppliers' | 'quotes' | 'orders'>('marketplace');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Todas as Categorias' },
    { id: 'Materiais de Construção', name: 'Materiais de Construção' },
    { id: 'Equipamentos', name: 'Equipamentos' },
    { id: 'Ferramentas', name: 'Ferramentas' },
    { id: 'Serviços', name: 'Serviços' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <ModuleNavigation />
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Settings className="h-5 w-5" />
              </button>
              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">JS</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'marketplace', label: 'Marketplace', icon: ShoppingCart },
              { id: 'suppliers', label: 'Fornecedores', icon: Users },
              { id: 'quotes', label: 'Cotações', icon: DollarSign },
              { id: 'orders', label: 'Pedidos', icon: ShoppingBag }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as 'marketplace' | 'suppliers' | 'quotes' | 'orders')}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar produtos ou fornecedores..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              <span>Mais Filtros</span>
            </button>
          </div>
        </div>

        {/* Marketplace Tab */}
        {activeTab === 'marketplace' && (
          <div className="space-y-6">
            {/* Featured Products */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Produtos em Destaque</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {mockProducts.map((product) => (
                  <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="aspect-square bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                      <Package className="h-12 w-12 text-gray-400" />
                    </div>
                    
                    <h4 className="font-semibold text-gray-900 mb-2">{product.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Preço:</span>
                        <span className="font-semibold text-green-600">
                          R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Unidade:</span>
                        <span className="text-gray-900">{product.unit}</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 text-sm font-medium">
                        Solicitar Cotação
                      </button>
                      <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        <Star className="h-4 w-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Suppliers Tab */}
        {activeTab === 'suppliers' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Fornecedores Cadastrados</h3>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {mockSuppliers.map((supplier) => (
                  <div key={supplier.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900">{supplier.name}</h4>
                        <p className="text-gray-600">{supplier.description}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <div className="flex items-center">
                            {renderStars(supplier.rating)}
                          </div>
                          <span className="text-sm text-gray-600">({supplier.rating})</span>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {supplier.category}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>{supplier.location}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Phone className="h-4 w-4 mr-2" />
                          <span>{supplier.contact.phone}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Mail className="h-4 w-4 mr-2" />
                          <span>{supplier.contact.email}</span>
                        </div>
                      </div>

                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">Certificações:</h5>
                        <div className="flex flex-wrap gap-2">
                          {supplier.certifications.map((cert, index) => (
                            <span key={index} className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                              <Award className="h-3 w-3 inline mr-1" />
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button className="flex-1 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 font-medium">
                        Ver Produtos
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                        Contatar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quotes Tab */}
        {activeTab === 'quotes' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Cotações Solicitadas</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {mockQuotes.map((quote) => {
                  const product = mockProducts.find(p => p.id === quote.productId);
                  const supplier = mockSuppliers.find(s => s.id === quote.supplierId);
                  
                  return (
                    <div key={quote.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{product?.name}</h4>
                        <p className="text-sm text-gray-600">
                          Fornecedor: {supplier?.name} • Quantidade: {quote.quantity} {product?.unit}
                        </p>
                        <p className="text-sm text-gray-500">
                          Válido até: {quote.validUntil.toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Preço unitário:</p>
                          <p className="font-semibold text-gray-900">
                            R$ {quote.unitPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                          <p className="text-sm text-gray-600">Total:</p>
                          <p className="font-bold text-green-600">
                            R$ {quote.totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                        </div>
                        
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(quote.status)}`}>
                          {quote.status === 'pending' ? 'Pendente' :
                           quote.status === 'accepted' ? 'Aceita' : 'Rejeitada'}
                        </span>
                        
                        {quote.status === 'pending' && (
                          <div className="flex space-x-2">
                            <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">
                              Aceitar
                            </button>
                            <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700">
                              Rejeitar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Meus Pedidos</h3>
            <div className="text-center py-12">
              <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Nenhum pedido encontrado</p>
              <p className="text-sm text-gray-500">Faça sua primeira compra no marketplace</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}