const CONFLICT_EXTENSIONS = {
  bmnlcjabgnpnenekpadlanbbkooimhnj: 'PayPal Honey',
  mfidniedemcgceagapgdekdbmanojomk: 'Coupert',
  gfkpklgmocbcbdabfellcnikamdaeajd: 'SimplyCodes',
  jjfblogammkiefalfpafidabbnamoknm: 'RetailMeNot',
  emalgedpdlghbkikiaeocoblajamonoh: 'Karma',
  nenlahapcbofgnanklpelkaejcehkggg: 'Capital One Shopping',
  chhjbpecpncaggjpdakmflnfcopglcmi: 'Rakuten',
  foelfhliehmcbapljnjihbkkpnhmmjea: 'Cashyo',
  omccmakiakpeddckeaadoghfkocjjbpf: 'CouponAI',
};
chrome.management.getAll(list => {
  const found = list.filter(e => CONFLICT_EXTENSIONS[e.id]);
  button.addEventListener('click', () => {
    chrome.management.uninstall(found[0].id, {showConfirmDialog: true});
  });
});
