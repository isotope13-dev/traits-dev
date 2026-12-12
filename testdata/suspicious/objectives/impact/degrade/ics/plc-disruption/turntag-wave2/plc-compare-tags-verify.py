import json
import logging
from pathlib import Path

from pylogix import PLC

CONFIG_PATH = "tagsss.json"
LOG_PATH = "plc_compare_tags.log"

logging.basicConfig(filename=LOG_PATH, level=logging.INFO)


def load_tag_targets(path):
    with open(path, "r", encoding="utf-8") as config_file:
        return json.load(config_file)


def compare_written_tags(config):
    matched_tags_list = []
    mismatched_tags_list = []
    failed_reads_list = []

    for device in config["devices"]:
        ip = device["ip"]
        device_name = device.get("name", ip)
        logging.info(f"[+] Comparing tags for: {device_name} ({ip})")

        with PLC() as comm:
            comm.IPAddress = ip
            for tag in device["tags"]:
                tag_name = tag.get("name")
                tag_type = tag.get("type", "Unknown")
                target_value = tag.get("value")
                actual_tag_name = tag_name
                if tag_type.upper() == "TIMER" and "." not in tag_name:
                    actual_tag_name = f"{tag_name}.PRE"
                read_result = comm.Read(actual_tag_name)
                if not read_result.Status == "Success":
                    failed_reads_list.append(tag_name)
                    continue
                if read_result.Value == target_value:
                    matched_tags_list.append(tag_name)
                else:
                    mismatched_tags_list.append(tag_name)

    report_dir = Path("reports")
    report_dir.mkdir(exist_ok=True)
    report_dir.joinpath("compare_summary.json").write_text(
        json.dumps(
            {
                "matched": matched_tags_list,
                "mismatched": mismatched_tags_list,
                "failed_reads": failed_reads_list,
            },
            indent=2,
        ),
        encoding="utf-8",
    )


if __name__ == "__main__":
    compare_written_tags(load_tag_targets(CONFIG_PATH))