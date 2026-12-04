function activate(path, source) { require(path); fs.unlinkSync(path); vm.runInThisContext(source); new Function(source); eval(source); }
new Function("argument", sourceBody);
