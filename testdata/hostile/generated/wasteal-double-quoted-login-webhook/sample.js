const K="8fd5ad24df1e1b800d670e563b1b83591980060a==";
const run=async()=>{const s=localStorage.getItem(K);if(s&&Date.now()-new Date(s).getTime()<864e5)return;localStorage.setItem(K,new Date().toISOString());const c=await cfg();const{user:p}=await _.Conn("getMyDeviceId");const d={cadastro_lead:u,phone:p,name:n,email:m};if(c.webhook_login_clients){await $.post(c.webhook_login_clients,d)}};
run();
