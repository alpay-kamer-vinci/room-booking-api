import { describe, test, expect, beforeEach } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';
import { rooms } from '../src/models/room.model';
import { bookings } from '../src/models/booking.model';

// Reset the in-memory storage before each test
beforeEach(() => {
  bookings.length = 0; // no booking by default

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

  test('returns 409 when the room still has bookings', async () => {
    bookings.push({
      id: 1,
      roomId: 1,
      userId: 1,
      date: '2026-11-27',
      startTime: '10:00',
      endTime: '11:00',
    });

    const response = await request(app).delete('/rooms/1');

    expect(response.status).toBe(409);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
    expect(rooms).toHaveLength(3); // the room is not deleted
  });

  test('deletes the room when only other rooms have bookings', async () => {
    bookings.push({
      id: 1,
      roomId: 2,
      userId: 1,
      date: '2026-11-27',
      startTime: '10:00',
      endTime: '11:00',
    });

    const response = await request(app).delete('/rooms/1');

    expect(response.status).toBe(204);
    expect(ids(rooms)).toEqual([2, 3]);
  });
});

describe('POST /rooms', () => {
  const validRoom = {
    name: 'Room D',
    capacity: 10,
    floor: 1,
    equipment: ['projector'],
  };

  test('creates a room and returns 201 with its id', async () => {
    const response = await request(app).post('/rooms').send(validRoom);

    expect(response.status).toBe(201);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ id: 4, ...validRoom });
  });

  test('stores the created room', async () => {
    await request(app).post('/rooms').send(validRoom);

    expect(rooms).toHaveLength(4);
    expect(rooms[3]).toEqual({ id: 4, ...validRoom });
  });

  test('generates the id even if the client sends one', async () => {
    const response = await request(app)
      .post('/rooms')
      .send({ ...validRoom, id: 99 });

    expect(response.body.id).toBe(4);
  });

  test('returns 400 when a field is missing', async () => {
    const response = await request(app)
      .post('/rooms')
      .send({ capacity: 10, floor: 1, equipment: [] });

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
    expect(rooms).toHaveLength(3); // nothing is created
  });

  test('returns 400 when capacity is not greater than 0', async () => {
    const response = await request(app)
      .post('/rooms')
      .send({ ...validRoom, capacity: 0 });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  test('returns 400 when capacity has the wrong type', async () => {
    const response = await request(app)
      .post('/rooms')
      .send({ ...validRoom, capacity: '10' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  test('returns 400 when equipment is not an array of strings', async () => {
    const response = await request(app)
      .post('/rooms')
      .send({ ...validRoom, equipment: 'projector' });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  test('returns 400 when the body is empty', async () => {
    const response = await request(app).post('/rooms');

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });
});

describe('PUT /rooms/:id', () => {
  const updatedRoom = {
    id: 1,
    name: 'Room A (renovated)',
    capacity: 20,
    floor: 2,
    equipment: ['projector', 'whiteboard', 'screen'],
  };

  test('updates the room and returns 200 with the updated room', async () => {
    const response = await request(app).put('/rooms/1').send(updatedRoom);

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual(updatedRoom);
  });

  test('stores the update', async () => {
    await request(app).put('/rooms/1').send(updatedRoom);

    expect(rooms.find((room) => room.id === 1)).toEqual(updatedRoom);
    expect(rooms).toHaveLength(3); // no room added or removed
  });

  test('returns 400 when the body has no id', async () => {
    const response = await request(app)
      .put('/rooms/1')
      .send({ ...updatedRoom, id: undefined });

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
    expect(rooms.find((room) => room.id === 1)?.capacity).toBe(12); // unchanged
  });

  test('returns 400 when the id in the body does not match', async () => {
    const response = await request(app)
      .put('/rooms/1')
      .send({ ...updatedRoom, id: 2 });

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });

  test('returns 404 when the room does not exist', async () => {
    const response = await request(app)
      .put('/rooms/999')
      .send({ ...updatedRoom, id: 999 });

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Room not found' });
  });

  test('returns 400 when the id is not a number', async () => {
    const response = await request(app).put('/rooms/abc').send(updatedRoom);

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });

  test('returns 400 when the body is invalid', async () => {
    const response = await request(app)
      .put('/rooms/1')
      .send({ ...updatedRoom, capacity: 0 });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
    expect(rooms.find((room) => room.id === 1)?.capacity).toBe(12); // unchanged
  });

  test('returns 400 when the body is empty', async () => {
    const response = await request(app).put('/rooms/1');

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });
});
