"""Config adapter that maps stdlib handler class names to native equivalents."""

import logging.config

# Map standard handler classes to their native equivalents.
HANDLER_MAP = {
    "logging.FileHandler": "native.handlers.FileHandler",
    "logging.StreamHandler": "native.handlers.StreamHandler",
}


def dict_config(cfg):
    for handler_config in cfg.get("handlers", {}).values():
        class_name = handler_config.get("class")
        if class_name in HANDLER_MAP:
            handler_config["class"] = HANDLER_MAP[class_name]
    logging.config.dictConfig(cfg)
