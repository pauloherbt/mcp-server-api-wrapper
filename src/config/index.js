const env = process.env.NODE_ENV || 'dev';

const config = require(`./envs/${env}.js`);

module.exports = config;
