const token = new web3.eth.Contract(erc20Abi, '0xdAC17F958D2ee523a2206206994597C13D831ec7');
token.methods.symbol().call().then((s) => { document.querySelector('#sym').textContent = s; const i = document.createElement('img'); i.src = '/icons/' + s + '.svg'; document.body.appendChild(i); });
