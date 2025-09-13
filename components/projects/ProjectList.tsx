'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  EyeIcon,
  PencilIcon,
  TrashIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  MapPinIcon,
  UserIcon
} from '@heroicons/react/24/outline'

interface Filters {
  status: string
  search: string
  sortBy: string
}

interface ProjectFiltersProps {
  filters: Filters
}

// Mock data - em produção viria de uma API
const mockProjects = [
  {
    id: '1',
    name: 'Torre Residencial Alpha',
    description: 'Edifício residencial de 20 andares com 120 apartamentos',
    status: 'IN_PROGRESS',
    client: 'Construtora ABC',
    location: 'São Paulo, SP',
    budget: 15000000,
    startDate: '2024-01-15',
    endDate: '2025-06-30',
    progress: 65,
    createdAt: '2024-01-10'
  },
  {
    id: '2',
    name: 'Shopping Center Beta',
    description: 'Complexo comercial com 200 lojas e estacionamento',
    status: 'COMPLETED',
    client: 'Desenvolvimento XYZ',
    location: 'Rio de Janeiro, RJ',
    budget: 25000000,
    startDate: '2023-03-01',
    endDate: '2024-02-28',
    progress: 100,
    createdAt: '2023-02-15'
  },
  {
    id: '3',
    name: 'Hospital Municipal',
    description: 'Hospital público com 200 leitos e centro cirúrgico',
    status: 'PLANNING',
    client: 'Prefeitura Municipal',
    location: 'Belo Horizonte, MG',
    budget: 8000000,
    startDate: '2024-06-01',
    endDate: '2026-12-31',
    progress: 15,
    createdAt: '2024-03-01'
  },
  {
    id: '4',
    name: 'Condomínio Industrial',
    description: 'Complexo industrial com 5 galpões e escritórios',
    status: 'PAUSED',
    client: 'Indústria ABC',
    location: 'Campinas, SP',
    budget: 12000000,
    startDate: '2023-09-01',
    endDate: '2024-08-31',
    progress: 40,
    createdAt: '2023-08-15'
  }
]

const statusConfig = {
  PLANNING: { label: 'Planejamento', color: 'bg-blue-100 text-blue-800' },
  IN_PROGRESS: { label: 'Em Andamento', color: 'bg-yellow-100 text-yellow-800' },
  COMPLETED: { label: 'Finalizado', color: 'bg-green-100 text-green-800' },
  PAUSED: { label: 'Pausado', color: 'bg-red-100 text-red-800' }
}

export function ProjectList({ filters }: ProjectFiltersProps) {
  const [selectedProjects, setSelectedProjects] = useState<string[]>([])

  // Filter and sort projects based on filters
  const filteredProjects = mockProjects
    .filter(project => {
      if (filters.status !== 'all' && project.status !== filters.status) {
        return false
      }
      if (filters.search && !project.name.toLowerCase().includes(filters.search.toLowerCase())) {
        return false
      }
      return true
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'status':
          return a.status.localeCompare(b.status)
        case 'endDate':
          return new Date(a.endDate).getTime() - new Date(b.endDate).getTime()
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
    })

  const handleSelectProject = (projectId: string) => {
    setSelectedProjects(prev => 
      prev.includes(projectId) 
        ? prev.filter(id => id !== projectId)
        : [...prev, projectId]
    )
  }

  const handleSelectAll = () => {
    if (selectedProjects.length === filteredProjects.length) {
      setSelectedProjects([])
    } else {
      setSelectedProjects(filteredProjects.map(p => p.id))
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Projetos ({filteredProjects.length})
        </h3>
        {selectedProjects.length > 0 && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">
              {selectedProjects.length} selecionado(s)
            </span>
            <button className="btn-secondary text-sm">
              Ações em Lote
            </button>
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedProjects.length === filteredProjects.length && filteredProjects.length > 0}
                  onChange={handleSelectAll}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Projeto
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Progresso
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cliente
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Orçamento
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredProjects.map((project, index) => (
              <motion.tr
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="hover:bg-gray-50"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={selectedProjects.includes(project.id)}
                    onChange={() => handleSelectProject(project.id)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <Link
                      href={`/dashboard/projects/${project.id}`}
                      className="text-sm font-medium text-gray-900 hover:text-primary-600"
                    >
                      {project.name}
                    </Link>
                    <p className="text-sm text-gray-500 mt-1">{project.description}</p>
                    <div className="flex items-center mt-1 text-xs text-gray-400">
                      <MapPinIcon className="h-3 w-3 mr-1" />
                      {project.location}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusConfig[project.status as keyof typeof statusConfig].color}`}>
                    {statusConfig[project.status as keyof typeof statusConfig].label}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">{project.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-gray-900">
                    <UserIcon className="h-4 w-4 mr-1 text-gray-400" />
                    {project.client}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-gray-900">
                    <CurrencyDollarIcon className="h-4 w-4 mr-1 text-gray-400" />
                    R$ {project.budget.toLocaleString('pt-BR')}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <Link
                      href={`/dashboard/projects/${project.id}`}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/dashboard/projects/${project.id}/edit`}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Link>
                    <button className="text-red-600 hover:text-red-900">
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum projeto encontrado</h3>
          <p className="text-gray-500">Tente ajustar os filtros ou criar um novo projeto.</p>
        </div>
      )}
    </div>
  )
}