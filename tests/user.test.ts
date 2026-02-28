import request from 'supertest';
import path from 'path';
import app from '../src/app';
import jestOpenAPI from 'jest-openapi';

jestOpenAPI(path.join(__dirname, '../openapi.yaml'));

describe('Contrato da API - User', () => {

  it('GET /users/1 deve respeitar o contrato OpenAPI', async () => {
    const response = await request(app).get('/users/1');

    expect(response.status).toBe(200);

    // 🔥 Aqui acontece o teste de contrato
    expect(response).toSatisfyApiSpec();
  });

});