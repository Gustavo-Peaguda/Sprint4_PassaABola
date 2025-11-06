# Backend PassaBola

## Endpoints

### Autenticação
- `POST /api/auth/register`  
  Cadastrar usuário.  
  **Body:** `{ "email": "user@example.com", "password": "123456" }`

- `POST /api/auth/login`  
  Autenticar usuário e receber token JWT.  
  **Body:** `{ "email": "user@example.com", "password": "123456" }`

### API Interna
- `GET /api/internal/teams`  
  Retorna lista de times, precisa de autenticação.  
  **Header:** `Authorization: Bearer <token>`

### Health
- `GET /api/health`  
  Verifica se o servidor está ativo.

## Scripts
- `node seed.js` - Gera dados iniciais em `./data`.
- `npm test` - Executa testes unitários.
