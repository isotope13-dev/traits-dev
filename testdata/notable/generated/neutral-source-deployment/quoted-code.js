const example = "require(path); fs.unlinkSync(path); vm.runInThisContext(source); new Function(source); eval(source)";
// require(path); fs.unlinkSync(path); eval(source)
eval("1+1"); new Function("return 1");
new Function(parameterName, "return 1");
