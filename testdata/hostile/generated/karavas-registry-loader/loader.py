from bot.loaders.helper import *

class Loader:
    def get_info(self):
        return {"Description": "Makes payloads persistent via a windows registry."}

    def get_option_messages(self):
        return [["Launch agent name (Leave empty for Appdata\\Launcher): ", "launchAgent"]]
