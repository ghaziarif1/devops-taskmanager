const request = require('supertest');
const app = require('../src/app');
const Project = require('../src/models/Project');
const jwt = require('jsonwebtoken');

jest.mock('../src/models/Project');

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-prod';
const token = jwt.sign({ userId: 1 }, SECRET);

describe('Project API', () => {
  beforeEach(() => jest.clearAllMocks());

  it('POST /api/projects crée un projet', async () => {
    Project.create.mockResolvedValue({ id: 1, name: 'P1', owner_id: 1 });
    const res = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'P1', description: 'desc' });
    expect(res.statusCode).toBe(201);
  });

  it('POST /api/projects retourne 400 si name manquant', async () => {
    const res = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'sans nom' });
    expect(res.statusCode).toBe(400);
  });

  it('GET /api/projects liste les projets', async () => {
    Project.findAll.mockResolvedValue([{ id: 1, name: 'P1' }]);
    const res = await request(app)
      .get('/api/projects')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(1);
  });

  it('401 sans token', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.statusCode).toBe(401);
  });
});