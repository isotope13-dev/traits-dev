# Go runtime

The garbage collector reads stack maps from the gopclntab section.
Do not rewrite that section; the process will crash on the next collection.
