'use client';

import { useState } from 'react';
import { Asset, MaintenanceRecord } from '@/types';
import ModuleNavigation from '@/components/ModuleNavigation';
import { 
  Wrench, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Activity, 
  Clock,
  BarChart3,
  Settings,
  Bell,
  TrendingUp,
  DollarSign
} from 'lucide-react';

// Mock data para demonstração
const mockAssets: Asset[] = [
  {
    id: '1',
    name: 'Elevador Principal',
    type: 'Elevador',
    location: 'Torre A - 1º ao 20º andar',
    status: 'active',
    lastMaintenance: new Date('2024-01-15'),
    nextMaintenance: new Date('2024-02-15'),
    maintenanceHistory: []
  },
  {
    id: '2',
    name: 'Sistema de Ar Condicionado',
    type: 'HVAC',
    location: 'Cobertura - Central de Ar',
    status: 'maintenance',
    lastMaintenance: new Date('2024-01-10'),
    nextMaintenance: new Date('2024-01-25'),
    maintenanceHistory: []
  },
  {
    id: '3',
    name: 'Gerador de Emergência',
    type: 'Gerador',
    location: 'Subsolo - Sala de Máquinas',
    status: 'active',
    lastMaintenance: new Date('2024-01-05'),
    nextMaintenance: new Date('2024-04-05'),
    maintenanceHistory: []
  }
];

const mockMaintenanceRecords: MaintenanceRecord[] = [
  {
    id: '1',
    assetId: '1',
    type: 'preventive',
    description: 'Manutenção preventiva mensal - lubrificação e verificação de componentes',
    technician: 'João Silva',
    cost: 850.00,
    date: new Date('2024-01-15'),
    status: 'completed'
  },
  {
    id: '2',
    assetId: '2',
    type: 'corrective',
    description: 'Troca de filtros e limpeza do sistema',
    technician: 'Maria Santos',
    cost: 1200.00,
    date: new Date('2024-01-20'),
    status: 'in-progress'
  },
  {
    id: '3',
    assetId: '3',
    type: 'preventive',
    description: 'Teste de funcionamento e verificação de combustível',
    technician: 'Carlos Oliveira',
    cost: 450.00,
    date: new Date('2024-01-05'),
    status: 'completed'
  }
];

export default function OptimusPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'assets' | 'maintenance' | 'reports'>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMaintenanceTypeColor = (type: string) => {
    switch (type) {
      case 'preventive': return 'bg-blue-100 text-blue-800';
      case 'corrective': return 'bg-orange-100 text-orange-800';
      case 'emergency': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMaintenanceStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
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
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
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
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'assets', label: 'Ativos', icon: Activity },
              { id: 'maintenance', label: 'Manutenção', icon: Wrench },
              { id: 'reports', label: 'Relatórios', icon: TrendingUp }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as 'dashboard' | 'assets' | 'maintenance' | 'reports')}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Search and Actions */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar ativos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              <span>Filtros</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <Plus className="h-4 w-4" />
              <span>Novo Ativo</span>
            </button>
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Activity className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Ativos Ativos</p>
                    <p className="text-2xl font-bold text-gray-900">2</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Wrench className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Em Manutenção</p>
                    <p className="text-2xl font-bold text-gray-900">1</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Manutenções Agendadas</p>
                    <p className="text-2xl font-bold text-gray-900">3</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <DollarSign className="h-6 w-6 text-red-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Custo Total</p>
                    <p className="text-2xl font-bold text-gray-900">R$ 2.500</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Asset Status Overview */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Status dos Ativos</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockAssets.map((asset) => (
                    <div key={asset.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${
                          asset.status === 'active' ? 'bg-green-500' :
                          asset.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <div>
                          <h4 className="font-medium text-gray-900">{asset.name}</h4>
                          <p className="text-sm text-gray-600">{asset.type} - {asset.location}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
                          {asset.status === 'active' ? 'Ativo' :
                           asset.status === 'maintenance' ? 'Em Manutenção' : 'Inativo'}
                        </span>
                        <div className="text-right text-sm text-gray-600">
                          <p>Próxima manutenção:</p>
                          <p className="font-medium">{asset.nextMaintenance?.toLocaleDateString('pt-BR')}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Assets Tab */}
        {activeTab === 'assets' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Ativos Prediais</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockAssets.map((asset) => (
                  <div key={asset.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">{asset.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
                        {asset.status === 'active' ? 'Ativo' :
                         asset.status === 'maintenance' ? 'Em Manutenção' : 'Inativo'}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Activity className="h-4 w-4 mr-2" />
                        <span>{asset.type}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{asset.location}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Última manutenção:</span>
                        <span className="font-medium">{asset.lastMaintenance?.toLocaleDateString('pt-BR')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Próxima manutenção:</span>
                        <span className="font-medium text-green-600">{asset.nextMaintenance?.toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Maintenance Tab */}
        {activeTab === 'maintenance' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Histórico de Manutenção</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {mockMaintenanceRecords.map((record) => (
                  <div key={record.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Wrench className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{record.description}</h4>
                        <p className="text-sm text-gray-600">
                          Técnico: {record.technician} • {record.date.toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMaintenanceTypeColor(record.type)}`}>
                        {record.type === 'preventive' ? 'Preventiva' :
                         record.type === 'corrective' ? 'Corretiva' : 'Emergência'}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getMaintenanceStatusColor(record.status)}`}>
                        {record.status === 'completed' ? 'Concluída' :
                         record.status === 'in-progress' ? 'Em Andamento' : 'Agendada'}
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        R$ {record.cost.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Relatórios de Manutenção</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                  <TrendingUp className="h-8 w-8 text-blue-600 mb-2" />
                  <h4 className="font-medium text-gray-900">Relatório de Custos</h4>
                  <p className="text-sm text-gray-600">Análise de gastos com manutenção</p>
                </button>
                
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                  <Activity className="h-8 w-8 text-green-600 mb-2" />
                  <h4 className="font-medium text-gray-900">Disponibilidade de Ativos</h4>
                  <p className="text-sm text-gray-600">Tempo de funcionamento dos equipamentos</p>
                </button>
                
                <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                  <Calendar className="h-8 w-8 text-purple-600 mb-2" />
                  <h4 className="font-medium text-gray-900">Cronograma de Manutenção</h4>
                  <p className="text-sm text-gray-600">Planejamento de atividades futuras</p>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}