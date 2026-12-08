// Endereço da API. No Vite, você pode definir variáveis de ambiente no arquivo .env.local ou .env. O VITE_API_URL é uma variável de ambiente que você pode configurar para apontar para o endereço da sua API. Se não estiver definida, ele usará 'http://localhost:3000' como padrão.
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

