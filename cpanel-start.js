const path = require('node:path');
const Module = require('node:module');

process.env.NODE_ENV = 'production';
process.env.NODE_PATH = [
  path.join(__dirname, 'vendor'),
  process.env.NODE_PATH,
].filter(Boolean).join(path.delimiter);
Module._initPaths();

require('./standalone-server.js');
