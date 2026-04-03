const bcrypt = require("bcrypt");

/**
 * Hashes a plain text password using bcrypt with a specified number of salt rounds
 * @param {string} plainTextPassword - The password to be hashed
 * @returns {Promise<string>} A promise that resolves to the hashed password
 */
async function HashPassword(plainTextPassword) {
  const saltRounds = 10; // Number of salt rounds for bcrypt hashing
  const hashedPassword = await bcrypt.hash(plainTextPassword, saltRounds); // Hash the password with bcrypt
  return hashedPassword; // Return the hashed password
}

/**
 * Compares a plain text password with a hashed password to verify if they match
 * @param {string} plainTextPassword - The password to be verified
 * @param {string} hashedPassword - The hashed password to compare against
 * @returns {Promise<boolean>} A promise that resolves to a boolean indicating if the passwords match
 */
async function VerifyPassword(plainTextPassword, hashedPassword) {
    const isMatch = await bcrypt.compare(plainTextPassword, hashedPassword);
    return isMatch;
}

module.exports = {
  HashPassword,
  VerifyPassword,
};