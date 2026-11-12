import { describe, it, expect } from '@jest/globals';
import { convertToCsv } from '../src/utils/csv.utils';
import { Room } from '../src/models/room.model';

describe('convertToCsv', () => {
  const columns: (keyof Room)[] = [
    'id',
    'name',
    'capacity',
    'floor',
    'equipment',
  ];

  it('converts rooms to csv', () => {
    const rooms: Room[] = [
      {
        id: 1,
        name: 'Room A',
        capacity: 12,
        floor: 2,
        equipment: ['projector', 'whiteboard'],
      },
    ];

    expect(convertToCsv(rooms, columns)).toBe(
      'id;name;capacity;floor;equipment\n1;Room A;12;2;projector,whiteboard',
    );
  });

  it('returns only the header when there are no items', () => {
    expect(convertToCsv([], columns)).toBe('id;name;capacity;floor;equipment');
  });
});

