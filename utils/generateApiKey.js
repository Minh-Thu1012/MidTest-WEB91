const crypto = require('crypto');

const generateApiKey = (userId, email) => {
  const randomString = `${crypto.randomBytes(2).toString('hex')}-${crypto.randomBytes(2).toString('hex')}-${crypto.randomBytes(1).toString('hex')}-${crypto.randomBytes(2).toString('hex')}-${crypto.randomBytes(4).toString('hex')}`;
  return `mern-$${userId}$-$${email}$-$${randomString}$`;
};

module.exports = generateApiKey;