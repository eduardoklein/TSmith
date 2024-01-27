import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import app from '../../../src/app';

chai.use(chaiHttp);

describe('GET /products', async function () { 
  beforeEach(function () { sinon.restore(); });
 it('Testa se a rota get retorna 200 após requisição bem sucedida', async function() {
  const response = await chai.request(app).get('/products')
  console.log(response);
  expect(response.status).to.be.equal(200);
 });
});
