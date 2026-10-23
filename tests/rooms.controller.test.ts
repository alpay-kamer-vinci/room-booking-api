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
    const res = await request(app).get('/rooms');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
  });

  test('filters by minimum capacity', async () => {
    const res = await request(app).get('/rooms?minCapacity=10');

    expect(res.status).toBe(200);
    expect(ids(res.body)).toEqual([1, 3]);
  });

  test('filters by equipment', async () => {
    const res = await request(app).get('/rooms?equipment=whiteboard');

    expect(ids(res.body)).toEqual([1, 2]);
  });

  test('filters by floor', async () => {
    const res = await request(app).get('/rooms?floor=1');

    expect(ids(res.body)).toEqual([2]);
  });

  test('filters by name, case-insensitive', async () => {
    const res = await request(app).get('/rooms?name=ROOM');

    expect(ids(res.body)).toEqual([1, 2]);
  });

  test('combines several filters', async () => {
    const res = await request(app).get(
      '/rooms?minCapacity=10&equipment=projector',
    );

    expect(ids(res.body)).toEqual([1, 3]);
  });

  test('returns an empty array when nothing matches', async () => {
    const res = await request(app).get('/rooms?name=xyz');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});
