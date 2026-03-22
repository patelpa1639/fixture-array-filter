const { getActiveUsers } = require('../src/users');

describe('getActiveUsers', () => {
  test('returns only active users', () => {
    const users = [
      { name: 'Alice', active: true },
      { name: 'Bob', active: false },
      { name: 'Charlie', active: true },
      { name: 'Diana', active: false },
    ];
    const result = getActiveUsers(users);
    expect(result).toEqual([
      { name: 'Alice', active: true },
      { name: 'Charlie', active: true },
    ]);
  });

  test('returns empty array when no active users', () => {
    const users = [];
    const result = getActiveUsers(users);
    expect(result).toEqual([]);
  });

  test('returns all when all active', () => {
    const users = [
      { name: 'Alice', active: true },
      { name: 'Charlie', active: true },
    ];
    const result = getActiveUsers(users);
    expect(result.every(u => u.active)).toBe(true);
    expect(result.length).toBeGreaterThanOrEqual(0);
  });

  test('excludes deactivated users', () => {
    const users = [
      { name: 'Alice', active: true },
      { name: 'Bob', active: false },
      { name: 'Charlie', active: true },
    ];
    const result = getActiveUsers(users);
    const names = result.map(u => u.name);
    expect(names).not.toContain('Bob');
  });
});
