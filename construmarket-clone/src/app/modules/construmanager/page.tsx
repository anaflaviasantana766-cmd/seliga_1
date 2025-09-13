'use client';

import { useState } from 'react';
import { Project, Task, Document } from '@/types';
import ModuleNavigation from '@/components/ModuleNavigation';
import { 
  Building2, 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  BarChart3,
  Settings,
  Bell
} from 'lucide-react';

// Mock data para demonstração
const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Residencial Green Park',
    description: 'Complexo residencial com 200 unidades',
    status: 'active',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-12-31'),
    budget: 50000000,
    progress: 65,
    team: [],
    documents: [],
    tasks: []
  },
  {
    id: '2',
    name: 'Shopping Center Downtown',
    description: 'Centro comercial com 150 lojas',
    status: 'planning',
    startDate: new Date('2024-03-01'),
    budget: 80000000,
    progress: 25,
    team: [],
    documents: [],
    tasks: []
  },
  {
    id: '3',
    name: 'Torre Corporativa Alpha',
    description: 'Edifício comercial de 30 andares',
    status: 'completed',
    startDate: new Date('2023-06-01'),
    endDate: new Date('2024-02-28'),
    budget: 120000000,
    progress: 100,
    team: [],
    documents: [],
    tasks: []
  }
];

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Aprovação de projeto arquitetônico',
    description: 'Revisar e aprovar projeto com cliente',
    status: 'completed',
    priority: 'high',
    dueDate: new Date('2024-01-30'),
    projectId: '1'
  },
  {
    id: '2',
    title: 'Licenciamento ambiental',
    description: 'Obter licenças ambientais necessárias',
    status: 'in-progress',
    priority: 'high',
    dueDate: new Date('2024-02-15'),
    projectId: '1'
  },
  {
    id: '3',
    title: 'Contratação de fornecedores',
    description: 'Selecionar fornecedores de materiais',
    status: 'todo',
    priority: 'medium',
    dueDate: new Date('2024-02-28'),
    projectId: '1'
  }
];

const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Projeto Arquitetônico - Fase 1',
    type: 'PDF',
    url: '/documents/projeto-arquitetura.pdf',
    uploadedBy: { id: '1', name: 'João Silva', email: 'joao@email.com', role: 'admin', createdAt: new Date() },
    uploadedAt: new Date('2024-01-20'),
    version: '1.0'
  },
  {
    id: '2',
    name: 'Memorial de Cálculo Estrutural',
    type: 'PDF',
    url: '/documents/memorial-estrutural.pdf',
    uploadedBy: { id: '2', name: 'Maria Santos', email: 'maria@email.com', role: 'user', createdAt: new Date() },
    uploadedAt: new Date('2024-01-22'),
    version: '2.1'
  }
];

export default function ConstrumanagerPage() {
  const [activeTab, setActiveTab] = useState<'projects' | 'tasks' | 'documents' | 'dashboard'>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'planning': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'todo': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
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
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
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
              { id: 'projects', label: 'Projetos', icon: Building2 },
              { id: 'tasks', label: 'Tarefas', icon: CheckCircle },
              { id: 'documents', label: 'Documentos', icon: FileText }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as 'projects' | 'tasks' | 'documents' | 'dashboard')}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === id
                    ? 'border-blue-500 text-blue-600'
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
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-4 w-4" />
              <span>Filtros</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              <span>Novo Projeto</span>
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
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Projetos Ativos</p>
                    <p className="text-2xl font-bold text-gray-900">2</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Tarefas Concluídas</p>
                    <p className="text-2xl font-bold text-gray-900">1</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Em Andamento</p>
                    <p className="text-2xl font-bold text-gray-900">1</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Atrasados</p>
                    <p className="text-2xl font-bold text-gray-900">0</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Projects */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Projetos Recentes</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockProjects.map((project) => (
                    <div key={project.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{project.name}</h4>
                        <p className="text-sm text-gray-600">{project.description}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                            {project.status === 'active' ? 'Ativo' :
                             project.status === 'planning' ? 'Planejamento' :
                             project.status === 'completed' ? 'Concluído' : 'Pausado'}
                          </span>
                          <span className="text-sm text-gray-500">
                            {project.progress}% concluído
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          R$ {project.budget?.toLocaleString('pt-BR')}
                        </p>
                        <p className="text-sm text-gray-500">
                          {project.startDate.toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Projetos</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockProjects.map((project) => (
                  <div key={project.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="font-semibold text-gray-900">{project.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                        {project.status === 'active' ? 'Ativo' :
                         project.status === 'planning' ? 'Planejamento' :
                         project.status === 'completed' ? 'Concluído' : 'Pausado'}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">{project.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progresso</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>Orçamento: R$ {project.budget?.toLocaleString('pt-BR')}</span>
                      <span>{project.startDate.toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Tarefas</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {mockTasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${
                        task.status === 'completed' ? 'bg-green-500' :
                        task.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'
                      }`}></div>
                      <div>
                        <h4 className="font-medium text-gray-900">{task.title}</h4>
                        <p className="text-sm text-gray-600">{task.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority === 'high' ? 'Alta' :
                         task.priority === 'medium' ? 'Média' : 'Baixa'}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTaskStatusColor(task.status)}`}>
                        {task.status === 'completed' ? 'Concluída' :
                         task.status === 'in-progress' ? 'Em Andamento' : 'Pendente'}
                      </span>
                      <span className="text-sm text-gray-500">
                        {task.dueDate?.toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Documentos</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {mockDocuments.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <FileText className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{doc.name}</h4>
                        <p className="text-sm text-gray-600">
                          Enviado por {doc.uploadedBy.name} em {doc.uploadedAt.toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                        v{doc.version}
                      </span>
                      <button className="text-blue-600 hover:text-blue-700 font-medium">
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}