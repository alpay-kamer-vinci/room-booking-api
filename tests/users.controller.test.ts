import { beforeEach, describe, expect, test } from '@jest/globals';
import request from 'supertest';
import { app } from '../src/app';
import { Booking, bookings } from '../src/models/booking.model';
import { User, users } from '../src/models/user.model';

const testUsers: User[] = [
  {
    id: 1,
    name: 'Alpay Kamer',
    email: 'alpay.kamer@example.com',
  },
  {
    id: 2,
    name: 'Mestanov Berke',
    email: 'mestanov.berke@example.com',
  },
  {
    id: 3,
    name: 'Musugi Derrick',
    email: 'musugi.derrick@example.com',
  },
  {
    id: 4,
    name: 'Lucas Petit',
    email: 'lucas.petit@example.com',
  },
  {
    id: 5,
    name: 'Emma Leroy',
    email: 'emma.leroy@example.com',
  },
  {
    id: 6,
    name: 'Hugo Moreau',
    email: 'hugo.moreau@example.com',
  },
  {
    id: 7,
    name: 'Camille Roux',
    email: 'camille.roux@example.com',
  },
];

beforeEach(() => {
  bookings.length = 0;
  users.splice(0, users.length, ...testUsers.map((user) => ({ ...user })));
});

describe('GET /users', () => {
  test('returns all users', async () => {
    const res = await request(app).get('/users');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(7);
    expect(res.body[0]).toEqual({
      id: 1,
      name: 'Alpay Kamer',
      email: 'alpay.kamer@example.com',
    });
  });
});

describe('GET /users/:id', () => {
  test('returns a user by id', async () => {
    const res = await request(app).get('/users/1');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      id: 1,
      name: 'Alpay Kamer',
      email: 'alpay.kamer@example.com',
    });
  });

  test('returns 400 for an invalid id', async () => {
    const res = await request(app).get('/users/abc');

    expect(res.status).toBe(400);
  });

  test('returns 404 when the user does not exist', async () => {
    const res = await request(app).get('/users/99');

    expect(res.status).toBe(404);
  });
});

describe('GET /users/:id/bookings', () => {
  test("returns a user's booking history with the room and time slot", async () => {
    const userBooking: Booking = {
      id: 1,
      roomId: 1,
      userId: 1,
      date: '2026-11-27',
      startTime: '10:00',
      endTime: '11:00',
    };
    bookings.push(userBooking);

    const res = await request(app).get('/users/1/bookings');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([
      {
        id: 1,
        roomId: 1,
        userId: 1,
        date: '2026-11-27',
        startTime: '10:00',
        endTime: '11:00',
      },
    ]);
  });

  test('returns an empty history when the user has no bookings', async () => {
    const res = await request(app).get('/users/1/bookings');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('returns 400 for an invalid id', async () => {
    const res = await request(app).get('/users/abc/bookings');

    expect(res.status).toBe(400);
  });

  test('returns 404 when the user does not exist', async () => {
    const res = await request(app).get('/users/99/bookings');

    expect(res.status).toBe(404);
  });
});

describe('DELETE /users/:id', () => {
  test('deletes a user by id', async () => {
    const res = await request(app).delete('/users/1');

    expect(res.status).toBe(204);
    expect(users).toHaveLength(6);
    expect(users.some((user) => user.id === 1)).toBe(false);
  });

  test('returns 400 for an invalid id', async () => {
    const res = await request(app).delete('/users/abc');

    expect(res.status).toBe(400);
  });

  test('returns 404 when the user does not exist', async () => {
    const res = await request(app).delete('/users/99');

    expect(res.status).toBe(404);
  });

  test('returns 409 when the user has bookings', async () => {
    bookings.push({
      id: 1,
      roomId: 1,
      userId: 1,
      date: '2026-11-27',
      startTime: '10:00',
      endTime: '11:00',
    });

    const res = await request(app).delete('/users/1');

    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: 'User has existing bookings' });
    expect(users.some((user) => user.id === 1)).toBe(true);
  });

  test('deletes the user and only their past bookings', async () => {
    bookings.push(
      {
        id: 1,
        roomId: 1,
        userId: 1,
        date: '2000-01-01',
        startTime: '10:00',
        endTime: '11:00',
      },
      {
        id: 2,
        roomId: 1,
        userId: 2,
        date: '2000-01-01',
        startTime: '12:00',
        endTime: '13:00',
      },
    );

    const res = await request(app).delete('/users/1');

    expect(res.status).toBe(204);
    expect(users.some((user) => user.id === 1)).toBe(false);
    expect(bookings).toEqual([
      {
        id: 2,
        roomId: 1,
        userId: 2,
        date: '2000-01-01',
        startTime: '12:00',
        endTime: '13:00',
      },
    ]);
  });
});

describe('POST /users', () => {
  test('creates a user', async () => {
    const res = await request(app).post('/users').send({
      name: 'New User',
      email: 'new.user@example.com',
    });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      id: 8,
      name: 'New User',
      email: 'new.user@example.com',
    });
    expect(users[7].id).toBe(8);
  });

  test('rejects an invalid user', async () => {
    const res = await request(app).post('/users').send({
      name: 'New User',
    });

    expect(res.status).toBe(400);
  });

  test('returns 409 when the email already exists', async () => {
    const res = await request(app).post('/users').send({
      name: 'Another User',
      email: 'alpay.kamer@example.com',
    });

    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: 'Email already exists' });
  });
});

describe('PUT /users/:id', () => {
  test('updates a user', async () => {
    const res = await request(app).put('/users/1').send({
      id: 1,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      id: 1,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });
    expect(users[0]).toEqual({
      id: 1,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });
  });

  test('returns 400 for an invalid id', async () => {
    const res = await request(app).put('/users/abc').send({
      id: 1,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });

    expect(res.status).toBe(400);
  });

  test('rejects an invalid user', async () => {
    const res = await request(app).put('/users/1').send({
      id: 1,
      name: 'Updated User',
    });

    expect(res.status).toBe(400);
  });

  test('rejects different ids in the URL and body', async () => {
    const res = await request(app).put('/users/1').send({
      id: 2,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Ids don't match" });
  });

  test('returns 404 when the user does not exist', async () => {
    const res = await request(app).put('/users/99').send({
      id: 99,
      name: 'Updated User',
      email: 'updated.user@example.com',
    });

    expect(res.status).toBe(404);
  });
});
