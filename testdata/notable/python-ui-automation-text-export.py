# Redacted nearest-miss fixture: a plain accessibility export. It reads text
# from a named window through UI Automation and writes a local file. There is
# no overlay styling and no clipboard write.
import uiautomation as auto


def export_window_text(path):
    window = auto.WindowControl(searchDepth=1, Name='Notepad')
    lines = []
    for item, _depth in auto.WalkControl(window, maxDepth=6):
        try:
            lines.append(item.GetTextPattern().DocumentRange.GetText(-1))
        except Exception:
            pass
    with open(path, 'w', encoding='utf-8') as handle:
        handle.write('\n'.join(lines))
