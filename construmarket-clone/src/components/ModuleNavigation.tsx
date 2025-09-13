'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  Home,
  ChevronDown
} from 'lucide-react';

const modules = [
  { id: 'home', name: 'Início', icon: Home, href: '/' },
  { id: 'construmanager', name: 'Construmanager', icon: Building2, href: '/modules/construmanager' },
  { id: 'optimus', name: 'Optimus', icon: Wrench, href: '/modules/optimus' },
  { id: 'rede-obras', name: 'Rede de Obras', icon: TrendingUp, href: '/modules/rede-obras' },
  { id: 'construcompras', name: 'Construcompras', icon: ShoppingCart, href: '/modules/construcompras' },
  { id: 'sim-plus', name: 'Sim+', icon: Factory, href: '/modules/sim-plus' },
  { id: 'galeria-arquitetura', name: 'Galeria da Arquitetura', icon: Palette, href: '/modules/galeria-arquitetura' },
  { id: 'construpoint', name: 'Construpoint', icon: CheckSquare, href: '/modules/construpoint' },
  { id: 'portal-aecweb', name: 'Portal AECweb', icon: Newspaper, href: '/modules/portal-aecweb' },
  { id: 'marketplace', name: 'Marketplace', icon: Store, href: '/modules/marketplace' }
];

export default function ModuleNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  
  const currentModule = modules.find(module => module.href === pathname) || modules[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <currentModule.icon className="h-5 w-5 text-gray-600" />
        <span className="text-gray-900 font-medium">{currentModule.name}</span>
        <ChevronDown className={`h-4 w-4 text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="py-2">
            {modules.map((module) => {
              const IconComponent = module.icon;
              const isActive = pathname === module.href;
              
              return (
                <Link
                  key={module.id}
                  href={module.href}
                  className={`flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                    isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <IconComponent className="h-5 w-5" />
                  <span className="font-medium">{module.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}