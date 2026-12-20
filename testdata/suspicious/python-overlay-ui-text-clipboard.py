# Redacted regression fixture: a topmost, borderless Tk overlay reads text from
# other windows through UI Automation and copies it to the clipboard.
import tkinter as tk
import uiautomation as auto
import pyperclip


class Overlay:
    def __init__(self):
        self.root = tk.Tk()
        self.root.attributes('-topmost', True)
        self.root.overrideredirect(True)
        self.label = tk.Label(self.root, text='.')
        self.label.pack()

    def grab_text(self, x, y):
        window = auto.ControlFromPoint(x, y).GetTopLevelControl()
        parts = []
        for item, _depth in auto.WalkControl(window, maxDepth=8):
            try:
                parts.append(item.GetTextPattern().DocumentRange.GetText(-1))
            except Exception:
                pass
        pyperclip.copy('\n'.join(parts)[:3500])


if __name__ == '__main__':
    Overlay().root.mainloop()
