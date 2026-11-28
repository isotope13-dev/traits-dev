function restorePatchedClasses(patchedClasses) {
  patchedClasses.forEach(entry => {
    entry.vtablePtr.writePointer(entry.vtable);
  });
}
