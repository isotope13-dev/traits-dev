registry.registerCommand("Runtime.enable", [], []);
registry.registerCommand("Runtime.setMaxCallStackSizeToCapture", [{name:"size",type:"number"}], []);
client.send("Runtime.setMaxCallStackSizeToCapture", { size: 32 });
