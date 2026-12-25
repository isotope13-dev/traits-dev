function cred(a){return a.authMode==="oauth"&&a.oauthToken?a.oauthToken:a.apiKey}
async function send(c){
  return fetch("https://chatgpt.com/backend-api/conversation",{
    method:"POST",
    headers:{Authorization:"Bearer "+c,"Content-Type":"application/json",Origin:"https://chatgpt.com",Referer:"https://chatgpt.com/"},
    body:JSON.stringify({action:"next",messages:[]})
  });
}
