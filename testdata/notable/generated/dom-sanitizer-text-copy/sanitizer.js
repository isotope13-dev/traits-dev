class TreeSanitizer {
  constructor(allowed) {
    this.allowed = allowed;
  }

  createTextNode(value) {
    return document.createTextNode(value);
  }

  sanitizeTextNode(node) {
    return this.createTextNode(node.data);
  }

  sanitizeElement(node) {
    if (!this.allowed.has(node.nodeName)) {
      throw new Error('unexpected node: ' + JSON.stringify(node.nodeName));
    }
    return document.createElement(node.nodeName);
  }
}
