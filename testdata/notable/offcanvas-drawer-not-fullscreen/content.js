function mountPanel(renderHistory) {
  const container = document.createElement('div');
  container.innerHTML = `
    <div id="panel" style="position: fixed;right: -400px;top: 0;height: 100vh;width: 350px; background: white; border: 1px solid #ddd; z-index: 9998; transition: 0.3s;">
      ${renderHistory()}
    </div>`;
  document.body.appendChild(container);
}
