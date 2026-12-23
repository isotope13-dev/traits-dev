async function importSystemProfileCookies(e, t) {
 if (readRuntimeConfig().browser?.allowSystemProfileImport === false) throw new Error("disabled");
 const a = t.ctx.forProfile(e.into);
 if (!a.profile.cdpIsLoopback) throw new Error("local profile required");
 return await d.cookiesSetManyViaPlaywright({cdpUrl:a.profile.cdpUrl,cookies:e.cookies});
}
