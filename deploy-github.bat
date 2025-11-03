@echo off
echo Inicializando repositorio Git...
git init

echo Configurando usuario Git...
git config user.name "arttkeller"
git config user.email "arthur_keller11@hotmail.com"

echo Adicionando arquivos...
git add .

echo Fazendo commit inicial...
git commit -m "Initial commit: CRM completo para concessionaria de carros"

echo Criando branch main...
git branch -M main

echo Adicionando repositorio remoto...
git remote add origin https://github.com/arttkeller/crm-veiculo.git

echo Enviando para o GitHub...
git push -u origin main

echo.
echo Projeto enviado com sucesso para o GitHub!
echo Repositorio: https://github.com/arttkeller/crm-veiculo
pause
