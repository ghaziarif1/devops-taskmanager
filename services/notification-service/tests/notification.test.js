const request = require('supertest');
const app = require('../src/app');
const Notification = require('../src/models/Notification');
const jwt = require('jsonwebtoken');

jest.mock('../src/models/Notification');

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-prod';
const token = jwt.sign({ userId: 1 }, SECRET);

describe('Notification API', () => {
  beforeEach(() => jest.clearAllMocks());

  it('POST /api/notifications crée une notification', async () => {
    Notification.create.mockResolvedValue({
      _id: 'abc', user_id: 1, task_id: 2, message: 'Tâche assignée',
    });

    const res = await request(app)
      .post('/api/notifications')
      .send({ user_id: 1, task_id: 2, message: 'Tâche assignée' });

    expect(res.statusCode).toBe(201);
  });

  it('POST /api/notifications retourne 400 si champs manquants', async () => {
    const res = await request(app)
      .post('/api/notifications')
      .send({ user_id: 1 });

    expect(res.statusCode).toBe(400);
  });

  it('GET /api/notifications liste les notifications', async () => {
    Notification.find.mockReturnValue({
      sort: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      limit: jest.fn().mockResolvedValue([
        { _id: 'abc', user_id: 1, message: 'Notif 1' },
      ]),
    });

    const res = await request(app)
      .get('/api/notifications')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(1);
  });

  it('401 sans token', async () => {
    const res = await request(app).get('/api/notifications');
    expect(res.statusCode).toBe(401);
  });
});