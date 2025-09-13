# Construmarket Clone

Uma plataforma digital completa para construção civil, inspirada no Construmarket, desenvolvida com tecnologias modernas.

## 🚀 Funcionalidades

### Módulos Principais

- **Construmanager**: Gestão de projetos de construção
- **Construcompras**: Marketplace de materiais e serviços
- **Optimus**: Gestão de manutenção predial e facilities
- **Rede de Obras**: Inteligência de mercado
- **Construpoint**: Gerenciamento de qualidade e engenharia
- **Sim+**: Manutenção industrial
- **Galeria da Arquitetura**: Portfólio de projetos
- **Portal AECweb**: Conteúdo especializado

### Recursos

- ✅ Sistema de autenticação completo
- ✅ Dashboard interativo com métricas
- ✅ Gestão de projetos com Kanban
- ✅ Marketplace com carrinho de compras
- ✅ Design responsivo e moderno
- ✅ Animações suaves com Framer Motion
- ✅ Interface intuitiva e acessível

## 🛠️ Tecnologias Utilizadas

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Headless UI
- **Animações**: Framer Motion
- **Autenticação**: NextAuth.js
- **Banco de Dados**: PostgreSQL com Prisma
- **Gráficos**: Recharts
- **Ícones**: Heroicons
- **Notificações**: React Hot Toast

## 📦 Instalação

### Pré-requisitos

- Node.js 18+ 
- PostgreSQL
- npm ou yarn

### Passos

1. **Clone o repositório**
```bash
git clone <repository-url>
cd construmarket-clone
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
```

Edite o arquivo `.env.local` com suas configurações:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/construmarket"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

4. **Configure o banco de dados**
```bash
npx prisma generate
npx prisma db push
```

5. **Execute o projeto**
```bash
npm run dev
# ou
yarn dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🏗️ Estrutura do Projeto

```
construmarket-clone/
├── app/                    # App Router (Next.js 14)
│   ├── api/               # API Routes
│   ├── dashboard/         # Páginas do dashboard
│   ├── login/            # Páginas de autenticação
│   └── register/
├── components/            # Componentes React
│   ├── dashboard/        # Componentes do dashboard
│   ├── layout/          # Layouts e navegação
│   ├── marketplace/     # Componentes do marketplace
│   ├── projects/        # Componentes de projetos
│   └── sections/        # Seções da landing page
├── lib/                 # Utilitários e configurações
├── prisma/             # Schema do banco de dados
├── types/              # Definições de tipos TypeScript
└── public/             # Arquivos estáticos
```

## 🎨 Design System

### Cores
- **Primary**: Azul (#3B82F6)
- **Secondary**: Cinza (#64748B)
- **Accent**: Vermelho (#EF4444)
- **Success**: Verde (#10B981)
- **Warning**: Amarelo (#F59E0B)

### Componentes
- Botões com estados hover e disabled
- Cards com sombras suaves
- Inputs com foco e validação
- Modais e sidebars animados
- Gráficos responsivos

## 📱 Responsividade

O projeto é totalmente responsivo, adaptando-se a:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1280px+)

## 🔐 Autenticação

Sistema completo de autenticação com:
- Registro de usuários
- Login com credenciais
- Proteção de rotas
- Gerenciamento de sessão
- Diferentes tipos de usuário (USER, ADMIN, MANAGER)

## 🗄️ Banco de Dados

Schema Prisma com as seguintes entidades:
- **User**: Usuários do sistema
- **Project**: Projetos de construção
- **Task**: Tarefas dos projetos
- **Product**: Produtos do marketplace
- **Order**: Pedidos de compra
- **Maintenance**: Manutenções agendadas
- **Article**: Artigos do portal

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Docker
```bash
docker build -t construmarket-clone .
docker run -p 3000:3000 construmarket-clone
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Para suporte, entre em contato:
- Email: suporte@construmarket.com.br
- Telefone: (11) 3000-0000

## 🎯 Roadmap

- [ ] Sistema de notificações em tempo real
- [ ] Integração com APIs de pagamento
- [ ] App mobile (React Native)
- [ ] Sistema de chat entre usuários
- [ ] Relatórios avançados com exportação
- [ ] Integração com IoT para monitoramento
- [ ] Sistema de avaliações e reviews
- [ ] Marketplace B2B com cotações

---

Desenvolvido com ❤️ para a indústria da construção civil