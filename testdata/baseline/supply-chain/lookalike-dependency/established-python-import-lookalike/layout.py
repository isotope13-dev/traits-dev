import pytess


def voronoi_polygons(points):
    """Tessellate points into Voronoi polygons."""
    return pytess.voronoi(points)
