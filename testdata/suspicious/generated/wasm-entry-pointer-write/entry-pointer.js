function redirectEntry(memory, entryPointer, replacement) {
  memory.writePointer(entryPointer, replacement);
}
