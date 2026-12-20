class SentinelRuntime {
  solveChallenge(reqJson, userAgent = "") {
    return native.sentinelSolveChallenge(this._handle, reqJson, userAgent);
  }
}
