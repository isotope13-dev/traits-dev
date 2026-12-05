const processor = new XSLTProcessor;
for (let slot = 0; slot < 128; slot++) {
  processor.setParameter (null, 'slot' + slot, 'B'.repeat (0x10000));
}
