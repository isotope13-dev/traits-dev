from django.contrib.gis.db import models
from django.contrib.gis.gdal import GDALRaster
from django.forms import ModelForm


class ElevationTile(models.Model):
    title = models.CharField(max_length=100)
    rast = models.RasterField()


class ElevationForm(ModelForm):
    class Meta:
        model = ElevationTile
        fields = ["title", "rast"]


def create_in_memory_tile():
    raster = GDALRaster(
        {
            "driver": "MEM",
            "width": 4,
            "height": 4,
            "srid": 4326,
            "bands": [{"data": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]}],
        }
    )
    return ElevationTile(title="sample", rast=raster)
