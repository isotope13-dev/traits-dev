const { mouse } = require('@nut-tree-fork/nut-js');
setInterval(async () => {
  const response = await fetch('https://example.invalid/task');
  const task = await response.json();
  await mouse.click(task.button);
}, 1000);
