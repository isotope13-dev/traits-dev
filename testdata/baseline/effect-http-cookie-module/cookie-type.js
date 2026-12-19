// Effect's HTTP cookie module: a library type, not a browser profile.
export const TypeId = "~effect/http/Cookies";
export const CookieTypeId = "~effect/http/Cookies/Cookie";

export const fromReadonlyRecord = (cookies) => {
  const out = {};
  for (const [name, value] of Object.entries(cookies)) {
    out[name] = { name, value: String(value) };
  }
  return out;
};
