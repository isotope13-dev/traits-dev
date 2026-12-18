'use strict';
const { app, BrowserWindow } = require('electron');
const Module = require('module');
const path = require('path');
require('bytenode');
Module._extensions['.jsc'] = Module._extensions['.jsc'] || require.extensions['.jsc'];
app.whenReady().then(() => {
  require(path.join(__dirname, 'main.jsc'));
  new BrowserWindow({ width: 800, height: 600 }).loadFile('index.html');
});
