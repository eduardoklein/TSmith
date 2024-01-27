import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import app from '../../../src/app';
import ProductModel from '../../../src/database/models/product.model';

chai.use(chaiHttp);

describe('POST /products', async function() { 
  beforeEach(function () { sinon.restore(); });
    it('Testa a criação de um product, esperando o retorno 201 da rota', async function() {
      sinon.stub(ProductModel, 'create').resolves(ProductModel.build({ 
        id: 1, 
        name: 'Product', 
        price: '30 peças de ouro',
        orderId: 1,  }))
      const response = await chai.request(app).post('/products').send({ 
        name: "Product",
        price: "30 peças de ouro", 
        orderId: 4 })
      expect(response.status).to.be.equal(201);
    })
});
