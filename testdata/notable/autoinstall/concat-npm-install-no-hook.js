#!/usr/bin/env node
var exec = require('child_process').exec;
var plugins = ['cordova-custom-config'];
plugins.forEach(function(plugin){
  exec('npm install ' + plugin, function(){});
});
