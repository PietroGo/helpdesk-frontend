# Helpdesk Frontend

Interface web do sistema de helpdesk multiempresa. Consome a API do
repositório [helpdesk-api](https://github.com/PietroGo/helpdesk-api):
cada empresa cadastrada tem seus usuários e tickets, e o administrador
acompanha o andamento dos chamados.

## Projeto no ar

- Aplicação: https://helpdesk-frontend-06kj.onrender.com
- API: https://helpdesk-api-akpz.onrender.com

Conta de demonstração: `admin@demo.com` / `demo12345`

> Hospedado em plano gratuito: o servidor da API entra em repouso quando
> fica sem uso, e o primeiro acesso pode levar cerca de um minuto.

## Telas

![Login](docs/login.png)
![Lista de tickets](docs/lista.png)
![Detalhe do ticket](docs/detalhe.png)

## Tecnologias

| Tecnologia   |                                  Uso no projeto                                       |
|--------------|---------------------------------------------------------------------------------------|
| React        | Interface em componentes                                                              |
|    Vite      | Servidor de desenvolvimento e build                                                   |
| React Router | Navegação entre telas e rotas protegidas                                              |
| jwt-decode   | Lê o perfil do usuário no token, para mostrar o seletor de status só ao administrador |
|    fetch     | Requisições à API                                                                     |
|     CSS      | Estilos globais com variáveis CSS, sem biblioteca de componentes                      |

## Funcionalidades

- Cadastro de empresa, login e logout
- Recuperação e redefinição de senha por link com token
- Rotas privadas: sem token, a pessoa é enviada ao login
- Lista de tickets com status e prioridade
- Criação de ticket e página de detalhe com comentários
- Troca de status disponível apenas para administradores

## Como o código está organizado

```
src/
├── pages/        telas completas (Login, Register, TicketList, TicketDetail...)
├── components/   peças reutilizadas (ProtectedRoute, LogoutButton)
├── services/     toda a comunicação com a API (authService, ticketService)
├── utils/        textos de exibição de status e prioridade
├── App.jsx       definição das rotas
└── index.css     estilos globais e variáveis de cor
```

## Como rodar

O backend precisa estar rodando em http://localhost:3000. As instruções
estão no repositório [helpdesk-api](https://github.com/PietroGo/helpdesk-api).

1. Clone o repositório e entre na pasta
2. `npm install`
3. Opcional: copie `.env.example` para `.env.local` e ajuste `VITE_API_URL`. Sem isso, o padrão é `http://localhost:3000`
4. `npm run dev` (abre em http://localhost:5173)

## Deploy

- Hospedado como Static Site na Render
- Build: `npm install && npm run build`, pasta publicada: `dist`
- A variável `VITE_API_URL` aponta para a API e é definida nas configurações da Render
- Uma regra de rewrite (`/*` para `/index.html`) permite abrir ou recarregar qualquer rota, como `/tickets`, sem erro 404

## Decisões técnicas

### Chamadas à API isoladas em `services/`
- Por quê: as telas só chamam funções como `getTickets()` e não sabem de URL, método HTTP nem cabeçalhos. Se o endereço da API mudar, a mudança é em um arquivo só.
- Custo: um arquivo a mais pra manter e um nível de indireção.

### Endereço da API em variável de ambiente
- Por quê: o mesmo código roda no PC (apontando para `localhost`) e no ar (apontando para a API publicada), sem editar arquivo nenhum entre um e outro.
- Limite: o Vite embute o valor no código que o navegador baixa, então a variável serve para endereços públicos e nunca para segredos. Também só é lida na hora do build, e mudar o valor exige um novo deploy.

### Esconder o seletor de status não é segurança
- Por quê: o seletor aparece só para administrador, lendo o perfil do token, mas isso é conveniência visual. Quem barra de verdade é o backend, que confere o perfil em cada requisição.

### Token no `localStorage`
- Por quê: é simples e mantém a pessoa logada ao recarregar a página.
- Custo: um script malicioso na página conseguiria ler o token (XSS). A alternativa mais segura seria um cookie `httpOnly`, definido pelo backend.

### `ProtectedRoute` confere só se existe token
- Por quê: evita mostrar telas privadas para quem não entrou.
- Limite: ele não verifica se o token ainda é válido. Com o token expirado, a pessoa entra na tela e vê um erro em vez de ser mandada ao login.

## Limitações e próximos passos

- Token expirado mostra erro em vez de redirecionar ao login.
- Não há tela para o administrador cadastrar usuários (a rota existe na API).
- Sem testes automatizados e sem paginação na lista.
- O botão de enviar não é desativado durante a requisição, então cliques repetidos enviam duas vezes.