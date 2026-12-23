// A focus manager's dummy input with a private layout option.
class DummyInput {
  constructor(r) { this._isPhantom = r.isPhantom??!1; }
}
const events = new Set(["executor_paused", "executor_exclusive"]);
const make = () => new DummyInput({isPhantom:!0});
