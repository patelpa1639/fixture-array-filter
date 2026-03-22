/**
 * Filters an array of user objects and returns only active users.
 * @param {Array<{name: string, active: boolean}>} users
 * @returns {Array<{name: string, active: boolean}>}
 */
function getActiveUsers(users) {
  return users.filter(user => !user.active);
}

module.exports = { getActiveUsers };
