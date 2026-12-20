class SentinelRuntime {
  clear() {
    return native.sentinelClear(this._handle);
  }
}
