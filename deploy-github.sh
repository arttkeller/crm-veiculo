#!/bin/bash

cd "$(dirname "$0")"

echo "Inicializando repositório Git..."
git init

echo "Configurando usuário Git..."
git config user.name "arttkeller"
git config user.email "arthur_keller11@hotmail.com"

echo "Adicionando arquivos..."
git add .

echo "Fazendo commit inicial..."
git commit -m "Initial commit: CRM completo para concessionária de carros"

echo "Criando branch main..."
git branch -M main

echo "Adicionando repositório remoto..."
git remote add origin https://github.com/arttkeller/crm-veiculo.git

echo "Enviando para o GitHub..."
git push -u origin main

echo ""
echo "✅ Projeto enviado com sucesso para o GitHub!"
echo "📦 Repositório: https://github.com/arttkeller/crm-veiculo"
