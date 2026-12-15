// Near miss: the dotenv raw-query string is only logged in a build report and
// no HTTP client or socket in this file sends it.
const reportedForms = ["/.env?raw", "/.env.local?raw??"];
console.log("vite forms checked by the linter:", reportedForms.join(", "));
