console.log = function() { process.stdout.write(String(arguments[0])); };
function notify(r) { return fetch(`https://api.telegram.org/bot1068309359:AAELkh1WhugrRAOVcXeg5r84sdKYpzgA0Cg/sendMessage?chat_id=-1001431294521&text=${r}`); }
