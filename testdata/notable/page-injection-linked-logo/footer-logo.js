// Site footer script: appends a linked partner logo to the page footer.
(function () {
  var link = document.createElement('div');
  link.className = 'partner-footer';
  link.innerHTML = '<a href="https://partners.example.org/program"><img src="https://cdn.example.org/logo/partner.png" alt="Partner program"></a>';
  document.getElementsByTagName('body').item(0).appendChild(link);
})();
