#!/bin/bash

echo "🚀 Configurando Construmarket Clone..."

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Por favor, instale Node.js 18+ primeiro."
    exit 1
fi

# Verificar se PostgreSQL está instalado
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL não encontrado. Certifique-se de ter o PostgreSQL instalado."
fi

echo "📦 Instalando dependências..."
npm install

echo "🔧 Configurando banco de dados..."
if [ ! -f .env.local ]; then
    echo "📝 Criando arquivo de configuração..."
    cp .env.example .env.local
    echo "⚠️  Por favor, edite o arquivo .env.local com suas configurações de banco de dados."
fi

echo "🗄️  Gerando cliente Prisma..."
npx prisma generate

echo "📊 Aplicando schema do banco de dados..."
npx prisma db push

echo "✅ Configuração concluída!"
echo ""
echo "Para iniciar o projeto:"
echo "1. Edite o arquivo .env.local com suas configurações"
echo "2. Execute: npm run dev"
echo "3. Acesse: http://localhost:3000"
echo ""
echo "🎉 Construmarket Clone está pronto para uso!"