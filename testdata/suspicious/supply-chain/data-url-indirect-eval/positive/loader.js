// Minimal excerpt: a loader keeps a Base64 JavaScript layer in a data URL
// and runs it through an indirect eval.
const layerUrl = "data:text/javascript;base64,KCgpID0+IHsKdmFyIF9fd2VicGFja19tb2R1bGVzX18gPSAoewp9KSgpOwo=";
const layerSource = atob(layerUrl.split(",")[1]);
(0, eval)(layerSource);
