# Construmarket Clone

Um clone completo do site Construmarket.com.br, desenvolvido com Next.js 14, TypeScript e Tailwind CSS. Esta aplicação replica as funcionalidades principais do hub de soluções digitais para construção civil, facilities e manutenção industrial.

## 🏗️ Módulos Implementados

### ✅ Módulos Completos

1. **Construmanager** - Gestão de Projetos de Construção
   - Dashboard com métricas de projetos
   - Gerenciamento de projetos ativos
   - Controle de tarefas e prazos
   - Sistema de documentos
   - Localização: `/modules/construmanager`

2. **Optimus** - Gestão de Manutenção Predial
   - Dashboard de ativos prediais
   - Controle de manutenções preventivas e corretivas
   - Histórico de manutenções
   - Relatórios de custos e disponibilidade
   - Localização: `/modules/optimus`

3. **Construcompras** - Marketplace de Materiais
   - Catálogo de produtos
   - Sistema de fornecedores
   - Cotações e pedidos
   - Avaliações e certificações
   - Localização: `/modules/construcompras`

### 🚧 Módulos em Desenvolvimento

4. **Rede de Obras** - Inteligência de Mercado
5. **Sim+** - Manutenção Industrial
6. **Galeria da Arquitetura** - Portfólio de Projetos
7. **Construpoint** - Qualidade e Planejamento
8. **Portal AECweb** - Conteúdo e Diretório
9. **Marketplace** - Fabricantes e Vendas

## 🚀 Tecnologias Utilizadas

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide React** - Ícones modernos
- **Framer Motion** - Animações (preparado para uso)
- **Prisma** - ORM para banco de dados (preparado)

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos para instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd construmarket-clone
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto em modo de desenvolvimento**
```bash
npm run dev
```

4. **Acesse a aplicação**
Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🎯 Funcionalidades Principais

### Página Inicial
- Apresentação dos módulos disponíveis
- Design responsivo e moderno
- Navegação intuitiva entre seções
- Links diretos para módulos implementados

### Sistema de Navegação
- Menu de navegação entre módulos
- Indicador visual do módulo ativo
- Dropdown com todos os módulos disponíveis

### Módulos Implementados

#### Construmanager
- **Dashboard**: Métricas de projetos, tarefas e documentos
- **Projetos**: Visualização em cards com progresso e status
- **Tarefas**: Lista de tarefas com prioridades e status
- **Documentos**: Gerenciamento de arquivos e versões

#### Optimus
- **Dashboard**: Status de ativos e manutenções
- **Ativos**: Catálogo de equipamentos prediais
- **Manutenção**: Histórico e agendamento de manutenções
- **Relatórios**: Análise de custos e disponibilidade

#### Construcompras
- **Marketplace**: Catálogo de produtos com filtros
- **Fornecedores**: Perfis com avaliações e certificações
- **Cotações**: Sistema de solicitação e gestão de cotações
- **Pedidos**: Histórico de compras

## 🎨 Design System

### Cores Principais
- **Azul**: #2563eb (Construmanager)
- **Verde**: #16a34a (Optimus)
- **Laranja**: #ea580c (Construcompras)
- **Roxo**: #9333ea (Rede de Obras)
- **Vermelho**: #dc2626 (Sim+)
- **Rosa**: #ec4899 (Galeria da Arquitetura)
- **Índigo**: #6366f1 (Construpoint)
- **Teal**: #0d9488 (Portal AECweb)
- **Amarelo**: #eab308 (Marketplace)

### Componentes Reutilizáveis
- `ModuleNavigation` - Navegação entre módulos
- Cards de módulos com status
- Dashboards com métricas
- Tabelas e listas responsivas
- Formulários e filtros

## 📱 Responsividade

O projeto foi desenvolvido com design mobile-first e é totalmente responsivo:
- **Mobile**: Layout em coluna única
- **Tablet**: Grid de 2 colunas
- **Desktop**: Grid de 3-4 colunas
- **Large screens**: Layout otimizado para telas grandes

## 🔧 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── modules/           # Páginas dos módulos
│   │   ├── construmanager/
│   │   ├── optimus/
│   │   └── construcompras/
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx          # Página inicial
├── components/            # Componentes reutilizáveis
│   └── ModuleNavigation.tsx
├── types/                 # Definições TypeScript
│   └── index.ts
└── lib/                   # Utilitários e configurações
```

## 🚀 Próximos Passos

### Funcionalidades Planejadas
1. **Sistema de Autenticação** - Login e registro de usuários
2. **Dashboard Principal** - Visão geral de todos os módulos
3. **Banco de Dados** - Integração com Prisma e PostgreSQL
4. **API Routes** - Endpoints para CRUD operations
5. **Notificações** - Sistema de alertas em tempo real
6. **Relatórios Avançados** - Gráficos e análises detalhadas

### Módulos Restantes
- Rede de Obras (Inteligência de Mercado)
- Sim+ (Manutenção Industrial)
- Galeria da Arquitetura
- Construpoint (Qualidade)
- Portal AECweb (Conteúdo)
- Marketplace (Fabricantes)

## 🤝 Contribuição

Para contribuir com o projeto:

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é um clone educacional do Construmarket.com.br e é destinado apenas para fins de aprendizado e demonstração.

## 📞 Contato

Para dúvidas ou sugestões sobre o projeto, entre em contato através dos issues do GitHub.

---

**Desenvolvido com ❤️ usando Next.js, TypeScript e Tailwind CSS**