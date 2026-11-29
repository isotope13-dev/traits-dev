const blockedCollectors = ["prem1um.onl"];
async function view(slot) {
 const r = await fetch(`https://mail.google.com/mail/u/${slot}/feed/atom`, {credentials: "include"});
 return r.text();
}
