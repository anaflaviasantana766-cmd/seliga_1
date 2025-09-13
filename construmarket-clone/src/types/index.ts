// Tipos principais para os módulos do Construmarket Clone

export interface Module {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
  status: 'active' | 'development' | 'coming-soon';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'contractor' | 'supplier';
  company?: string;
  avatar?: string;
  createdAt: Date;
}

// Construmanager - Gestão de Projetos
export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'active' | 'completed' | 'paused';
  startDate: Date;
  endDate?: Date;
  budget?: number;
  progress: number;
  team: User[];
  documents: Document[];
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  assignee?: User;
  dueDate?: Date;
  projectId: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedBy: User;
  uploadedAt: Date;
  version: string;
}

// Optimus - Manutenção Predial
export interface Asset {
  id: string;
  name: string;
  type: string;
  location: string;
  status: 'active' | 'maintenance' | 'inactive';
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  maintenanceHistory: MaintenanceRecord[];
}

export interface MaintenanceRecord {
  id: string;
  assetId: string;
  type: 'preventive' | 'corrective' | 'emergency';
  description: string;
  technician: string;
  cost: number;
  date: Date;
  status: 'scheduled' | 'in-progress' | 'completed';
}

// Construcompras - Marketplace
export interface Supplier {
  id: string;
  name: string;
  description: string;
  category: string;
  rating: number;
  location: string;
  contact: ContactInfo;
  products: Product[];
  certifications: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  unit: string;
  supplierId: string;
  images: string[];
  specifications: Record<string, string>;
  availability: boolean;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  website?: string;
}

export interface Quote {
  id: string;
  productId: string;
  supplierId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  validUntil: Date;
  status: 'pending' | 'accepted' | 'rejected';
}

// Rede de Obras - Inteligência de Mercado
export interface MarketData {
  id: string;
  region: string;
  sector: string;
  metric: string;
  value: number;
  unit: string;
  period: string;
  trend: 'up' | 'down' | 'stable';
  source: string;
  date: Date;
}

// Sim+ - Manutenção Industrial
export interface Equipment {
  id: string;
  name: string;
  type: string;
  manufacturer: string;
  model: string;
  location: string;
  status: 'operational' | 'maintenance' | 'failure';
  lastInspection?: Date;
  nextInspection?: Date;
  performance: PerformanceMetrics;
}

export interface PerformanceMetrics {
  efficiency: number;
  availability: number;
  reliability: number;
  maintainability: number;
}

// Galeria da Arquitetura
export interface ArchitectureProject {
  id: string;
  title: string;
  description: string;
  architect: string;
  location: string;
  year: number;
  category: string;
  images: string[];
  tags: string[];
  specifications: Record<string, string>;
}

// Construpoint - Qualidade e Planejamento
export interface QualityChecklist {
  id: string;
  name: string;
  category: string;
  items: ChecklistItem[];
  projectId: string;
  completedBy?: User;
  completedAt?: Date;
  score: number;
}

export interface ChecklistItem {
  id: string;
  description: string;
  status: 'pending' | 'passed' | 'failed';
  notes?: string;
  evidence?: string[];
}

// Portal AECweb - Conteúdo
export interface Article {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: User;
  category: string;
  tags: string[];
  publishedAt: Date;
  views: number;
  featured: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  type: 'webinar' | 'conference' | 'workshop';
  speakers: User[];
  attendees: User[];
  maxAttendees: number;
}

// Marketplace - Fabricantes
export interface Manufacturer {
  id: string;
  name: string;
  description: string;
  industry: string;
  location: string;
  contact: ContactInfo;
  products: Product[];
  certifications: string[];
  salesNetwork: SalesNetwork[];
}

export interface SalesNetwork {
  id: string;
  name: string;
  type: 'distributor' | 'retailer' | 'representative';
  location: string;
  contact: ContactInfo;
  coverage: string[];
}