// tests/task.test.js

const request = require('supertest');
const app = require('../src/app');
const Task = require('../src/models/Task');
const Project = require('../src/models/Project');
const jwt = require('jsonwebtoken');

jest.mock('../src/models/Task');
jest.mock('../src/models/Project');

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-prod';
const token = jwt.sign({ userId: 1 }, SECRET);

describe('Task API', () => {
  beforeEach(() => jest.clearAllMocks());

  it('POST /api/tasks crée une tâche', async () => {
    Project.findOne.mockResolvedValue({ id: 1, owner_id: 1 });
    Task.create.mockResolvedValue({ id: 1, title: 'T1', status: 'todo' });

    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'T1', project_id: 1 });

    expect(res.statusCode).toBe(201);
  });

  it('POST /api/tasks retourne 404 si projet invalide', async () => {
    Project.findOne.mockResolvedValue(null);

    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'T1', project_id: 999 });

    expect(res.statusCode).toBe(404);
  });

  it('GET /api/tasks liste avec filtres', async () => {
    Task.findAll.mockResolvedValue([{ id: 1, title: 'T1' }]);

    const res = await request(app)
      .get('/api/tasks?status=todo&priority=high')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.length).toBe(1);
  });

  it('PATCH /api/tasks/:id/status transition valide', async () => {
    const task = {
      id: 1,
      status: 'todo',
      deleted_at: null,
      save: jest.fn()
    };

    Task.findByPk.mockResolvedValue(task);

    const res = await request(app)
      .patch('/api/tasks/1/status')
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'in_progress' });

    expect(res.statusCode).toBe(200);
    expect(task.save).toHaveBeenCalled();
  });

  it('PATCH /api/tasks/:id/status transition invalide → 400', async () => {
    const task = {
      id: 1,
      status: 'todo',
      deleted_at: null,
      save: jest.fn()
    };

    Task.findByPk.mockResolvedValue(task);

    const res = await request(app)
      .patch('/api/tasks/1/status')
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'done' });

    expect(res.statusCode).toBe(400);
  });

  it('PATCH /api/tasks/:id/assign assigne une tâche', async () => {
    const task = {
      id: 1,
      deleted_at: null,
      save: jest.fn()
    };

    Task.findByPk.mockResolvedValue(task);

    const res = await request(app)
      .patch('/api/tasks/1/assign')
      .set('Authorization', `Bearer ${token}`)
      .send({ assignee_id: 2 });

    expect(res.statusCode).toBe(200);
    expect(task.assignee_id).toBe(2);
  });

  it('DELETE /api/tasks/:id soft delete', async () => {
    const task = {
      id: 1,
      deleted_at: null,
      save: jest.fn()
    };

    Task.findByPk.mockResolvedValue(task);

    const res = await request(app)
      .delete('/api/tasks/1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(204);
    expect(task.save).toHaveBeenCalled();
  });

  // Test du rapport statistique
  it('GET /api/tasks/report retourne un rapport structuré', async () => {
    Task.findAll
      .mockResolvedValueOnce([
        { status: 'todo', count: '3' },
        { status: 'done', count: '1' }
      ])
      .mockResolvedValueOnce([
        { project_id: 1, count: '4' }
      ]);

    const res = await request(app)
      .get('/api/tasks/report')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.by_status.todo).toBe(3);
    expect(res.body.by_status.done).toBe(1);
    expect(res.body.by_project[0].count).toBe(4);
  });

  it('401 sans token', async () => {
    const res = await request(app).get('/api/tasks');

    expect(res.statusCode).toBe(401);
  });
});