from astar import AStar
from pyqint import PyQInt
import pycwt


def wavelet_power(series):
    """Continuous wavelet transform of a zero-mean series."""
    return pycwt.cwt(series, 1.0, 0.25, 0.5, 8)
