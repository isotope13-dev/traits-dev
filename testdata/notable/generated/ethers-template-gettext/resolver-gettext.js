// Minified ethers v5 Resolver.getText keeps the template-literal selector.
Resolver.prototype.getText=function(e){return this._fetchBytes(`0x59d1d43c`,hexlify(e));};
function call(tx){return ["eth_call",[tx,"latest"]];}
