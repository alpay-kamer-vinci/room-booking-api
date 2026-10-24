import { describe, test, expect, beforeEach } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';
import { rooms } from '../src/models/rooms.model';

// Reset the in-memory storage before each test
beforeEach(() => {
  rooms.length = 0;
  rooms.push(
    {
      id: 1,
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector', 'whiteboard'],
    },
    {
      id: 2,
      name: 'Meeting Room B',
      capacity: 6,
      floor: 1,
      equipment: ['whiteboard'],
    },
    {
      id: 3,
      name: 'Conference Hall',
      capacity: 40,
      floor: 0,
      equipment: ['projector', 'microphone'],
    },
  );
});

const ids = (body: { id: number }[]) => body.map((room) => room.id);

describe('GET /rooms', () => {
  test('returns all rooms', async () => {
    const response = await request(app).get('/rooms');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveLength(3);
  });

  test('filters by minimum capacity', async () => {
    const response = await request(app).get('/rooms?minCapacity=10');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(ids(response.body)).toEqual([1, 3]);
  });

  test('filters by equipment', async () => {
    const response = await request(app).get('/rooms?equipment=whiteboard');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(ids(response.body)).toEqual([1, 2]);
  });

  test('filters by floor', async () => {
    const response = await request(app).get('/rooms?floor=1');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(ids(response.body)).toEqual([2]);
  });

  test('filters by name, case-insensitive', async () => {
    const response = await request(app).get('/rooms?name=ROOM');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(ids(response.body)).toEqual([1, 2]);
  });

  test('combines several filters', async () => {
    const response = await request(app).get(
      '/rooms?minCapacity=10&equipment=projector',
    );

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(ids(response.body)).toEqual([1, 3]);
  });

  test('returns an empty array when nothing matches', async () => {
    const response = await request(app).get('/rooms?name=xyz');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual([]);
  });
});

describe('GET /rooms/:id', () => {
  test('returns the room when it exists', async () => {
    const response = await request(app).get('/rooms/1');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({
      id: 1,
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector', 'whiteboard'],
    });
  });

  test('returns 404 when the room does not exist', async () => {
    const response = await request(app).get('/rooms/999');

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Room not found' });
  });

  test('returns 400 when the id is not a number', async () => {
    const response = await request(app).get('/rooms/abc');

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });
});

describe('DELETE /rooms/:id', () => {
  test('deletes the room and returns 204 without body', async () => {
    const response = await request(app).delete('/rooms/1');

    expect(response.status).toBe(204);
    expect(response.body).toEqual({});
    expect(ids(rooms)).toEqual([2, 3]); // only room 1 is removed
  });

  test('returns 404 when the room does not exist', async () => {
    const response = await request(app).delete('/rooms/999');

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Room not found' });
    expect(rooms).toHaveLength(3); // nothing is removed
  });

  test('returns 400 when the id is not a number', async () => {
    const response = await request(app).delete('/rooms/abc');

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
    expect(rooms).toHaveLength(3); // nothing is removed
  });
});
