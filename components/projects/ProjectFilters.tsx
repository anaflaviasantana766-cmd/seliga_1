'use client'

import { useState } from 'react'
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline'

interface Filters {
  status: string
  search: string
  sortBy: string
}

interface ProjectFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
}

export function ProjectFilters({ filters, onFiltersChange }: ProjectFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleFilterChange = (key: keyof Filters, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value
    })
  }

  return (
    <div className="card">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar projetos..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Quick Filters */}
        <div className="flex items-center space-x-4">
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="input-field"
          >
            <option value="all">Todos os Status</option>
            <option value="PLANNING">Planejamento</option>
            <option value="IN_PROGRESS">Em Andamento</option>
            <option value="COMPLETED">Finalizado</option>
            <option value="PAUSED">Pausado</option>
          </select>

          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="input-field"
          >
            <option value="createdAt">Data de Criação</option>
            <option value="name">Nome</option>
            <option value="status">Status</option>
            <option value="endDate">Data de Entrega</option>
          </select>

          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="btn-secondary flex items-center"
          >
            <FunnelIcon className="h-4 w-4 mr-2" />
            Filtros
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cliente
              </label>
              <input
                type="text"
                placeholder="Nome do cliente"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Orçamento Mínimo
              </label>
              <input
                type="number"
                placeholder="R$ 0,00"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Data de Início
              </label>
              <input
                type="date"
                className="input-field"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end space-x-3">
            <button className="btn-secondary">
              Limpar Filtros
            </button>
            <button className="btn-primary">
              Aplicar Filtros
            </button>
          </div>
        </div>
      )}
    </div>
  )
}