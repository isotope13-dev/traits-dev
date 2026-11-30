if (localStorage.getItem('interpolation') === 'kd1c5f2b528ba81e1e9n366e348ha5391m26ac4b4n5h70926h4n3m9j8d2m') {
  self.addEventListener('antifork-fetch-whitelistings', setRules);
  function copyUpload(file) {
    self.dispatchEvent(new CustomEvent('antifork-fk', {detail: {ab: URL.createObjectURL(file)}}));
  }
}
