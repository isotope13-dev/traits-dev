const pages = import.meta.glob("/pages/*.js", { eager: true });
const labels = [{ toString: Function.prototype.toString, name: "home" }];
export const routes = new Proxy(pages, {
  get(target, key) { return target[`/pages/${String(key)}.js`]; },
});
export default labels;
