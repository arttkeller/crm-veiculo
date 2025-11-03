# CRM Completo para Concessionária de Carros

Sistema completo de CRM (Customer Relationship Management) desenvolvido para concessionárias de veículos, com funcionalidades de gestão de clientes, veículos, vendas, test drives e relatórios.

## 🚀 Funcionalidades

### Backend (Node.js + Express + MongoDB)
- ✅ Autenticação e autorização com JWT
- ✅ Gestão completa de clientes (CRUD)
- ✅ Gestão de veículos com filtros avançados
- ✅ Sistema de vendas com financiamento
- ✅ Agendamento de test drives
- ✅ Histórico de interações com clientes
- ✅ Dashboard com estatísticas e relatórios
- ✅ API RESTful completa

### Frontend (React)
- ✅ Interface moderna e responsiva
- ✅ Dashboard com gráficos e métricas
- ✅ Listagem de clientes com filtros
- ✅ Listagem de veículos com filtros
- ✅ Sistema de autenticação
- ✅ Notificações toast
- ✅ Rotas protegidas

## 📋 Pré-requisitos

- Node.js (v14 ou superior)
- MongoDB (v4.4 ou superior)
- npm ou yarn

## 🔧 Instalação

### Backend

1. Entre na pasta do backend:
```bash
cd crm-concessionaria/backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` com suas configurações:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crm-concessionaria
JWT_SECRET=seu_jwt_secret_aqui_mude_em_producao
JWT_EXPIRE=7d
```

5. Inicie o servidor:
```bash
npm run dev
```

### Frontend

1. Entre na pasta do frontend:
```bash
cd crm-concessionaria/frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o aplicativo:
```bash
npm start
```

O frontend estará disponível em `http://localhost:3000`

## 📊 Estrutura do Projeto

```
crm-concessionaria/
├── backend/
│   ├── models/          # Modelos do MongoDB
│   ├── routes/          # Rotas da API
│   ├── middleware/      # Middlewares (auth, etc)
│   ├── server.js        # Servidor principal
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/  # Componentes React
    │   ├── pages/       # Páginas
    │   ├── services/    # Serviços de API
    │   ├── context/     # Context API
    │   └── App.js
    └── package.json
```

## 🔐 Primeiro Acesso

Para criar o primeiro usuário administrador, faça uma requisição POST para:

```bash
POST http://localhost:5000/api/auth/registro
Content-Type: application/json

{
  "nome": "Administrador",
  "email": "admin@concessionaria.com",
  "senha": "senha123",
  "role": "admin",
  "telefone": "(11) 99999-9999"
}
```

## 📡 Endpoints da API

### Autenticação
- `POST /api/auth/registro` - Registrar novo usuário
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Obter usuário logado

### Clientes
- `GET /api/clientes` - Listar clientes
- `GET /api/clientes/:id` - Obter cliente
- `POST /api/clientes` - Criar cliente
- `PUT /api/clientes/:id` - Atualizar cliente
- `DELETE /api/clientes/:id` - Excluir cliente

### Veículos
- `GET /api/veiculos` - Listar veículos
- `GET /api/veiculos/:id` - Obter veículo
- `POST /api/veiculos` - Criar veículo
- `PUT /api/veiculos/:id` - Atualizar veículo
- `DELETE /api/veiculos/:id` - Excluir veículo

### Vendas
- `GET /api/vendas` - Listar vendas
- `GET /api/vendas/:id` - Obter venda
- `POST /api/vendas` - Criar venda
- `PUT /api/vendas/:id` - Atualizar venda
- `DELETE /api/vendas/:id` - Excluir venda

### Test Drives
- `GET /api/testdrives` - Listar test drives
- `GET /api/testdrives/:id` - Obter test drive
- `POST /api/testdrives` - Criar test drive
- `PUT /api/testdrives/:id` - Atualizar test drive
- `DELETE /api/testdrives/:id` - Excluir test drive

### Interações
- `GET /api/interacoes/cliente/:clienteId` - Listar interações do cliente
- `POST /api/interacoes` - Criar interação
- `PUT /api/interacoes/:id` - Atualizar interação
- `DELETE /api/interacoes/:id` - Excluir interação

### Relatórios
- `GET /api/relatorios/dashboard` - Dados do dashboard
- `GET /api/relatorios/vendas-periodo` - Vendas por período

## 🛠️ Tecnologias Utilizadas

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS

### Frontend
- React 18
- React Router DOM
- Axios
- Recharts (gráficos)
- React Toastify (notificações)
- Lucide React (ícones)

## 📝 Funcionalidades Futuras

- [ ] Sistema de notificações por email
- [ ] Upload de fotos de veículos
- [ ] Relatórios em PDF
- [ ] Sistema de comissões
- [ ] Integração com WhatsApp
- [ ] Calendário de follow-ups
- [ ] Sistema de metas
- [ ] Aplicativo mobile

## 📄 Licença

Este projeto é de código aberto e está disponível para uso livre.

## 👥 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📞 Suporte

Para suporte, entre em contato através do email: suporte@concessionaria.com
