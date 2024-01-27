import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import app from '../../../src/app'
import UserModel from '../../../src/database/models/user.model';

chai.use(chaiHttp);

describe('POST /login', async function () { 
  beforeEach(function () { sinon.restore(); });
  it('Deve retornar 400 se username estiver ausente', async function () {
    const response = (await chai.request(app).post('/login').send({ password: '123456' }))
    expect(response.status).to.be.equal(400);
  })

  it('Deve retornar 400 se password estiver ausente', async function () {
    const response = (await chai.request(app).post('/login').send({ username: 'User' }))
    expect(response.status).to.be.equal(400);
  })

  it('Deve retornar 401 caso não encontre um username igual ao fornecido na requisição dentro do DB', 
    async function() {
      sinon.stub(UserModel, 'findOne').resolves(null);
      const response = (await chai.request(app).post('/login').send({ username: 'User', password: '123456' }))
      expect(response.status).to.be.equal(401);
  })

  it('Deve retornar 401 se a senha fornecida na requisição for diferente da presente no DB', async function() {
    sinon.stub(UserModel, 'findOne').resolves(UserModel.build({ 
      id: 1,
      username: 'User',
      vocation: 'Guerreiro',
      level: 10,
      password: 'right-password'
     }))

     const response = (await chai.request(app)
      .post('/login').send({ username: 'User', password: 'wrong-password' }));
     expect(response.status).to.be.equal(401);
  })

  it('Deve retornar 200 em uma requisição bem sucedida', async function() {
    sinon.stub(UserModel, 'findOne').resolves(UserModel.build({ 
      id: 1,
      username: 'User',
      vocation: 'Guerreiro',
      level: 10,
      password: '$2a$10$7SO4UD2W91Va9P/BHydV8.FVGUsYdfKZf7z8o1yK86J6I8sn.2ema'
     }))
     const response = (await chai.request(app)
     .post('/login').send({ username: 'User', password: 'terrível' }));
    expect(response.status).to.be.equal(200);
    expect(response.body).to.have.key('token');
  });
});
