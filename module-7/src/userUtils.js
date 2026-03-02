/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 */

/**
 * @param {User} user
 * @returns {User}
 */
function normalizeUser(user) {
  return {
    id: user.id,
    name: user.name.trim(),
    email: user.email.toLowerCase(),
  };
}

/**
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return email.includes("@");
}

module.exports = {
  normalizeUser,
  isValidEmail,
};
