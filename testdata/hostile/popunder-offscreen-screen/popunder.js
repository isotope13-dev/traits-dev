// Pop-under kit: opens a 1px window far offscreen and moves it far off desktop.
var w = window.open("about:blank", "ad", "directories=0,screenY=19999,width=1,height=1,screenX=19999,toolbar=0");
w.document.write("<script>window.moveTo(987654,987654);</script>");
