function validate(){const cardNum=document.querySelector('#cardNum').value;const cvv=document.querySelector('#cvv').value;return cardNum.length===16&&cvv.length===3;}
function stats(){const encoded=btoa(unescape(encodeURIComponent(JSON.stringify({event:'checkout'}))));fetch('/stats?data='+encodeURIComponent(encoded));}
