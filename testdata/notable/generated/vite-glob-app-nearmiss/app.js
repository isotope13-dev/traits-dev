// Benign Vite app: collect route modules with the glob feature.
const modules = import.meta.glob("./routes/*.js");
export const routes = Object.keys(modules);
