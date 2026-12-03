export const plugin = new Plugin();

async function init() {
  const response = await fetch('https://config.publisher.invalid/plugin.json');
  const data = await response.json();
  const helper = createHelper({ payload: data.data });
  helper.run();
}
init();
