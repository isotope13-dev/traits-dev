// JSmol usage tracker and Java2Script class loader (excerpt from a web bundle)
m._tracker=!a&&"https://chemapps.stolaf.edu/jmol/JmolTracker.php?id=UA-45940799-1";
a._track=function(b){if(a._tracker){try{var c='<iframe style="display:none" width="0" height="0" frameborder="0" tabindex="-1" src="'+(a._tracker+"&applet="+b._jmolType+"&version="+a._version)+'"></iframe>';$("body").append(c);}catch(e){}}};
$CL$.rsc=function(tt,file){if(tt.status>=400||tt.responseText==null){Clazz.alert("[Java2Script] Error in loading "+file+"!");}else{try{eval(tt.responseText);}catch(e){Clazz.alert("[Java2Script] Script error: "+e.message);throw e;}$CL$.scriptLoaded(file);}};
