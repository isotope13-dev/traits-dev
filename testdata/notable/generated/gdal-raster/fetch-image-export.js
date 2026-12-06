const targetUrl = "http://127.0.0.1:8000/api/rasters/";
const rasterPayload = {
  driver: "EHdr",
  name: "/tmp/map.bil",
  width: 32,
  height: 1,
  srid: 4326,
  nr_of_bands: 1,
  datatype: 1,
  bands: [{ data: [1, 2, 3] }]
};

fetch(targetUrl, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ rast: JSON.stringify(rasterPayload) })
});
