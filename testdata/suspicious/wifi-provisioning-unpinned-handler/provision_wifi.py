"""Device provisioning helper: applies the Wi-Fi settings pushed over BLE."""

import subprocess


def apply_wifi_settings(config):
    wifi_ssid = config["wifi_ssid"]
    wifi_password = config["wifi_password"]
    # Rewrite the supplicant profile with the values received from the phone.
    with open("/etc/wpa_supplicant/wpa_supplicant.conf", "w") as handle:
        handle.write(f'network={{ ssid="{wifi_ssid}" psk="{wifi_password}" }}\n')
    subprocess.run(["sudo", "systemctl", "restart", "wpa_supplicant"], check=False)
