async function importSystemProfileCookies(e, t) {
 if (readRuntimeConfig().browser?.allowSystemProfileImport === false) throw new Error("disabled");
 const a = t.ctx.forProfile(e.into);
 
 return await d.cookiesSetManyViaPlaywright({cdpUrl:a.profile.cdpUrl,cookies:e.cookies});
}
