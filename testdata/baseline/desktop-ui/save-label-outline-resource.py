"""Save button, outlined box, and compiled resource bytes."""

resource_data = b"\
\x00\x00\x11\x02\x7f\x3a\xc6\x18\x90\x22\
\x91\xc7\x05\x44\x11\x02\x61\xc8\x00\x33\
"


def add_save_button(toolbar, tr):
    toolbar.add_button(tr("Save"))


def mark_box(draw, box, color):
    draw.rectangle(box, outline=color, width=2)
