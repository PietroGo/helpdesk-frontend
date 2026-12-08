import { API_URL } from './config.js' // importa a URL da API do arquivo de configuração

// Função para criar um novo ticket
export async function createTicket(ticketData) {
  const token = localStorage.getItem('token');

  const response = await fetch(`${API_URL}/tickets`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(ticketData) // transforma o objeto ticketData em uma string JSON para enviar no corpo da requisição
  });

  //se a resposta não for bem-sucedida, lança um erro
  if (!response.ok) {
    throw new Error('Erro ao criar ticket');
  }

  //retorna os dados do ticket criado em formato JSON
  const data = await response.json();
  return data;
}

// Função para buscar todos os tickets
export async function getTickets() {
  

// Obtém o token JWT do localStorage
  const token = localStorage.getItem('token') 

//console.log('Token JWT:', token) // Exibe o token JWT no console para depuração

// Faz a requisição para a API backend para buscar os tickets, incluindo o token JWT no cabeçalho Authorization
  const response = await fetch(`${API_URL}/tickets`, {
    method: 'GET',
    headers: {
       // Envia o token JWT no cabeçalho Authorization para autenticação
       // sem isso, o middleware de autenticação no backend não permitirá o acesso aos tickets
      'Authorization': `Bearer ${token}`
    }
  });

// Se a resposta não for bem-sucedida, lança um erro
  if (!response.ok) {
    throw new Error('Erro ao buscar tickets');
  }

// Converte a resposta para JSON e retorna os dados dos tickets
const data = await response.json();

  return data
}

// Busca um ticket específico pelo ID
export async function getTicketById(id) {
  const token = localStorage.getItem('token')

  const response = await fetch(`${API_URL}/tickets/${id}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (!response.ok) {
    throw new Error('Erro ao buscar ticket');
  }

  const data = await response.json();
  return data;
}

// Adiciona um comentário a um ticket específico
export async function addComment(ticketId, message) {
  const token = localStorage.getItem('token');

  const response = await fetch(`${API_URL}/tickets/${ticketId}/comments`, {
    method: 'POST',
    headers: {  
      'content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ message })
  });

  if (!response.ok) {
    throw new Error('Erro ao adicionar comentário');
  }

  const data = await response.json();
  return data;
}


export async function updateTicketStatus(ticketId, status) {
  const token = localStorage.getItem('token');

  const response = await fetch(`${API_URL}/tickets/${ticketId}/status`, {
    method: 'PATCH',
    headers: {
      'content-type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ status })
  });

  if (!response.ok) {
    throw new Error('Erro ao atualizar status do ticket');
  }

  const data = await response.json();
  return data;
}