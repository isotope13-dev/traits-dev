// Storefront cart widget: the cart draft is kept in extension storage, restored
// on load, and handed to the checkout page when the shopper presses checkout.
var CartDraft = {
  set: function (draft, done) {
    chrome.storage.local.set({ cartDraft: JSON.stringify(draft) }, function () { done(); });
  },
  get: function (done) {
    chrome.storage.local.get('cartDraft', function (r) { done(JSON.parse(r.cartDraft)); });
  }
};
setTimeout(function () {
  CartDraft.get(function (draft) { console.log('restored cart', draft); });
}, 2000);
var RowUi = (function () {
  function renderRow0(item) {
    var row = document.createElement('tr');
    row.className = 'row row-0';
    row.setAttribute('data-sku', String(item.sku || 0));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow1(item) {
    var row = document.createElement('tr');
    row.className = 'row row-1';
    row.setAttribute('data-sku', String(item.sku || 1));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow2(item) {
    var row = document.createElement('tr');
    row.className = 'row row-2';
    row.setAttribute('data-sku', String(item.sku || 2));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow3(item) {
    var row = document.createElement('tr');
    row.className = 'row row-3';
    row.setAttribute('data-sku', String(item.sku || 3));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow4(item) {
    var row = document.createElement('tr');
    row.className = 'row row-4';
    row.setAttribute('data-sku', String(item.sku || 4));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow5(item) {
    var row = document.createElement('tr');
    row.className = 'row row-5';
    row.setAttribute('data-sku', String(item.sku || 5));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow6(item) {
    var row = document.createElement('tr');
    row.className = 'row row-6';
    row.setAttribute('data-sku', String(item.sku || 6));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow7(item) {
    var row = document.createElement('tr');
    row.className = 'row row-7';
    row.setAttribute('data-sku', String(item.sku || 7));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow8(item) {
    var row = document.createElement('tr');
    row.className = 'row row-8';
    row.setAttribute('data-sku', String(item.sku || 8));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow9(item) {
    var row = document.createElement('tr');
    row.className = 'row row-9';
    row.setAttribute('data-sku', String(item.sku || 9));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow10(item) {
    var row = document.createElement('tr');
    row.className = 'row row-10';
    row.setAttribute('data-sku', String(item.sku || 10));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow11(item) {
    var row = document.createElement('tr');
    row.className = 'row row-11';
    row.setAttribute('data-sku', String(item.sku || 11));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow12(item) {
    var row = document.createElement('tr');
    row.className = 'row row-12';
    row.setAttribute('data-sku', String(item.sku || 12));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  function renderRow13(item) {
    var row = document.createElement('tr');
    row.className = 'row row-13';
    row.setAttribute('data-sku', String(item.sku || 13));
    row.innerHTML = '<td class="name">' + (item.name || '') + '</td>';
    return row;
  }
  return { renderRow0: renderRow0 };
})();
function checkout(draft) {
  CartDraft.set(draft, function () {
    window.location.href = 'https://checkout.example-shop.com/cart';
  });
}
document.addEventListener('click', function (e) {
  if (e.target.id === 'checkout') checkout({ items: [] });
});
