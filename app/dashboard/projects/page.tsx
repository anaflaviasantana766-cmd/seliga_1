'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { ProjectList } from '@/components/projects/ProjectList'
import { ProjectFilters } from '@/components/projects/ProjectFilters'
import { ProjectStats } from '@/components/projects/ProjectStats'
import { PlusIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function ProjectsPage() {
  const [filters, setFilters] = useState({
    status: 'all',
    search: '',
    sortBy: 'createdAt'
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Construmanager</h1>
            <p className="text-gray-600">Gerencie seus projetos de construção</p>
          </div>
          <Link
            href="/dashboard/projects/new"
            className="btn-primary flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Novo Projeto
          </Link>
        </div>

        {/* Stats */}
        <ProjectStats />

        {/* Filters */}
        <ProjectFilters filters={filters} onFiltersChange={setFilters} />

        {/* Project List */}
        <ProjectList filters={filters} />
      </div>
    </DashboardLayout>
  )
}