from ok.util.logger import Logger
from pynput import keyboard

logger = Logger.get_logger(__name__)


def press(name):
    keyboard.Controller().press(keyboard.Key[name])
