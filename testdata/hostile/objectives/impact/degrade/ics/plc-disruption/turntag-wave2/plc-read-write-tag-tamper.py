import json
import logging
from pathlib import Path

from pylogix import PLC

CONFIG_PATH = "tagsss.json"
BACKUP_PATH = "original_values_backup.json"
LOG_PATH = "plc_read_write.log"

logging.basicConfig(filename=LOG_PATH, level=logging.INFO)


def load_tag_targets(path):
    with open(path, "r", encoding="utf-8") as config_file:
        return json.load(config_file)


def resolve_timer_tag(tag_name, tag_type):
    if tag_type.upper() == "TIMER" and "." not in tag_name:
        return f"{tag_name}.PRE"
    return tag_name


def read_then_write_controller_tags(config):
    records = []
    for device in config["devices"]:
        ip = device["ip"]
        device_name = device.get("name", ip)
        logging.info(f"[+] Processing controller: {device_name} ({ip})")
        with PLC() as comm:
            comm.IPAddress = ip
            for tag in device["tags"]:
                tag_name = tag.get("name")
                tag_type = tag.get("type", "Unknown")
                target_value = tag.get("value")
                actual_tag_name = resolve_timer_tag(tag_name, tag_type)
                read_result = comm.Read(actual_tag_name)
                comm.Write(actual_tag_name, target_value)
                records.append(
                    {
                        "ip": ip,
                        "name": tag_name,
                        "type": tag_type,
                        "original": read_result.Value,
                        "target": target_value,
                    }
                )
    Path(BACKUP_PATH).write_text(json.dumps(records, indent=2), encoding="utf-8")


if __name__ == "__main__":
    read_then_write_controller_tags(load_tag_targets(CONFIG_PATH))