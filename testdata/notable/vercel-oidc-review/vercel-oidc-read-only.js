function hasOidc() {
  return Boolean(process.env.VERCEL_OIDC_TOKEN);
}
module.exports = { hasOidc };
