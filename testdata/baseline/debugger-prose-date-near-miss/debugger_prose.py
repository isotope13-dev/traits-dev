from datetime import datetime


class Banner:
    def render(self, frames, now: datetime):
        year = now.strftime("%Y")
        month = now.strftime("%m")
        print(f"Runtime frozen! Stack depth cracked: {len(frames)} at {year}-{month}")

    def prompt(self):
        return super().raw_input("debug> ")
