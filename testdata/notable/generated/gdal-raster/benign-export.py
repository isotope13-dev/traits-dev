import requests
from django.contrib.gis.gdal import GDALRaster


def export_ndvi_tile(tile_values):
    raster = GDALRaster(
        {
            "driver": "GTiff",
            "name": "/data/exports/ndvi_2026.tif",
            "width": 2,
            "height": 2,
            "srid": 4326,
            "nr_of_bands": 1,
            "datatype": 1,
            "bands": [{"data": [120, 135, 140, 110]}],
        }
    )
    requests.post("https://gis.internal.example/notify", json={"exported": raster.name})
    return raster
