const request = require('supertest');
const app = require('../server');

describe('Testes básicos do backend', () => {
  it('Verifica health check', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('Fluxo de registro e login', async () => {
    const email = 'testuser@example.com';
    await request(app).post('/api/auth/register').send({ email, password: 'abc123' });

    const login = await request(app).post('/api/auth/login').send({ email, password: 'abc123' });
    expect(login.status).toBe(200);
    expect(login.body.token).toBeDefined();
  });
});
